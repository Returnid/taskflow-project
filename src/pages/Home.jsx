import { useEffect, useState } from "react";
import API from "../services/api";

function Home() {
  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = () => {
    API.get("/tasks")
      .then((response) => {
        setTasks(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const addTask = () => {
    const newTask = {
      title,
      description,
      status: "Pending",
    };

    API.post("/tasks", newTask)
      .then(() => {
        fetchTasks();

        setTitle("");
        setDescription("");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const deleteTask = (id) => {
    API.delete(`/tasks/${id}`)
      .then(() => {
        fetchTasks();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div>
      <h1 className="mb-4">Task Manager</h1>

      <div className="card p-4 mb-4">
        <h4>Add New Task</h4>

        <input
          className="form-control mb-3"
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="form-control mb-3"
          type="text"
          placeholder="Task description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button className="btn btn-primary" onClick={addTask}>
          Add Task
        </button>
      </div>

      {tasks.map((task) => (
        <div key={task.id} className="card p-3 mb-3 shadow-sm">
          <h3>{task.title}</h3>

          <p>{task.description}</p>

          <span className="badge bg-warning text-dark mb-3">
            {task.status}
          </span>

          <button
            className="btn btn-danger"
            onClick={() => deleteTask(task.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;