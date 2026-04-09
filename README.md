# Task Manager App

Hi, this is my submission for the full stack developer assignment. It's a simple task manager where you can add, delete, and check off tasks. I also added some filters and made sure the tasks keep their state and save if you refresh the page.

**Submitted by:**
Name: G Vishwas
Email: gvishwasreddy459@gmail.com
Phone no: 9844644999

### Tech Stack used:
- Frontend: HTML, CSS, and basic JavaScript. (Didn't use React or anything to keep it lightweight)
- Backend: Python with Flask API.
- Database: I just saved everything to a local file called `tasks.json` so you don't need to install MySQL or Mongo.

### How to run the code

**1. Run the backend server:**
Open your terminal and go into the `backend` folder.
Make a virtual environment:
`python3 -m venv venv`
`source venv/bin/activate`

Install the packages:
`pip install flask flask-cors`

And then start it up:
`python3 app.py`

*(Note: It runs on port 5001 because port 5000 is sometimes blocked by Mac AirTunes.)*

**2. Open the website:**
You literally just need to go to the `frontend` folder and double click the `index.html` file. It will open up straight in your browser and connect to the local python server.

### Extra stuff I added (Bonuses):
- Buttons to filter tasks by completed/incomplete.
- You can double click on a task title to rename it.
- Tasks stay saved in the json file even after you refresh.
- Setup a small python test file (`test_app.py`).

Thanks for checking out my assignment!
