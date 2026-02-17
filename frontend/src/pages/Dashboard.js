import { useEffect, useState } from "react";
import axios from "../api/axios";
import Navbar from "../components/Navbar";
import TaskItem from "../components/TaskItem";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("pending");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    setLoading(true);
    const res = await axios.get("/tasks");
    setTasks(res.data);
    setLoading(false);
  };

  const addTask = async () => {
    if (!title) return;
    await axios.post("/tasks", { title, status });
    setTitle("");
    setStatus("pending");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const updateTask = async (id, updatedData) => {
    await axios.put(`/tasks/${id}`, updatedData);
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div className="p-8 max-w-3xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6">Dashboard</h2>

        <div className="bg-white p-4 rounded shadow mb-6">
          <div className="flex gap-3 mb-3">
            <input
              className="flex-1 p-3 border rounded"
              placeholder="New Task"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <select
              className="p-3 border rounded"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>

            <button
              onClick={addTask}
              className="bg-green-500 text-white px-6 rounded hover:bg-green-600 transition"
            >
              Add
            </button>
          </div>
        </div>

        <input
          className="w-full p-3 border rounded mb-6"
          placeholder="Search tasks..."
          onChange={(e) => setSearch(e.target.value)}
        />

        {loading ? (
          <p className="text-center text-gray-500">Loading tasks...</p>
        ) : filteredTasks.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            No tasks found.
          </div>
        ) : (
          filteredTasks.map((task) => (
            <TaskItem
              key={task._id}
              task={task}
              onDelete={deleteTask}
              onUpdate={updateTask}
            />
          ))
        )}
      </div>
    </>
  );
}

export default Dashboard;
