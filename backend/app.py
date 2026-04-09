import json
import os
import uuid
from datetime import datetime
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

DATA_FILE = "tasks.json"

def load_tasks():
    if not os.path.exists(DATA_FILE):
        return []
    try:
        with open(DATA_FILE, "r") as f:
            return json.load(f)
    except:
        return []

def save_tasks(tasks):
    with open(DATA_FILE, "w") as f:
        json.dump(tasks, f, indent=4)

@app.route("/tasks", methods=["GET"])
def get_tasks():
    tasks = load_tasks()
    status_filter = request.args.get("status")
    if status_filter == "completed":
        tasks = [t for t in tasks if t.get("completed") is True]
    elif status_filter == "incomplete":
        tasks = [t for t in tasks if t.get("completed") is False]
    return jsonify(tasks), 200

@app.route("/tasks", methods=["POST"])
def create_task():
    data = request.get_json()
    if not data or "title" not in data or not str(data["title"]).strip():
        return jsonify({"error": "Title is required"}), 400
    
    tasks = load_tasks()
    new_task = {
        "id": str(uuid.uuid4()),
        "title": str(data["title"]).strip(),
        "completed": False,
        "createdAt": datetime.now().isoformat()
    }
    tasks.append(new_task)
    save_tasks(tasks)
    return jsonify(new_task), 201

@app.route("/tasks/<task_id>", methods=["PATCH"])
def update_task(task_id):
    data = request.get_json()
    if not data:
        return jsonify({"error": "No updates provided"}), 400

    tasks = load_tasks()
    task = None
    for t in tasks:
        if t["id"] == task_id:
            task = t
            break
            
    if not task:
        return jsonify({"error": "Task not found"}), 404
        
    if "completed" in data:
        task["completed"] = bool(data["completed"])
    if "title" in data:
        if not str(data["title"]).strip():
            return jsonify({"error": "Title cannot be empty"}), 400
        task["title"] = str(data["title"]).strip()
        
    save_tasks(tasks)
    return jsonify(task), 200

@app.route("/tasks/<task_id>", methods=["DELETE"])
def delete_task(task_id):
    tasks = load_tasks()
    task_exists = False
    new_tasks = []
    for t in tasks:
        if t["id"] == task_id:
            task_exists = True
        else:
            new_tasks.append(t)
            
    if not task_exists:
        return jsonify({"error": "Task not found"}), 404
        
    save_tasks(new_tasks)
    return jsonify({"message": "Task deleted successfully"}), 200

if __name__ == "__main__":
    app.run(port=5001, debug=True)
