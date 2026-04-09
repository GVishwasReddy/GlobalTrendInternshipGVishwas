import unittest
import json
from app import app

class TaskManagerTest(unittest.TestCase):
    def setUp(self):
        self.app = app.test_client()
        self.app.testing = True

    def test_create_get_task(self):
        res = self.app.post('/tasks', data=json.dumps({"title": "Test"}), content_type='application/json')
        self.assertEqual(res.status_code, 201)
        task_id = json.loads(res.data)["id"]
        
        res = self.app.get('/tasks')
        data = json.loads(res.data)
        self.assertTrue(any(t["id"] == task_id for t in data))

if __name__ == '__main__':
    unittest.main()
