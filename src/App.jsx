import { useEffect, useState } from "react";
import TaskItem from "./components/TaskItem";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));
    if (saved) setTasks(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: task, completed: false }]);
    setTask("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6">

        <h1 className="text-3xl font-semibold text-center text-gray-800">
          Task Tracker
        </h1>
        <p className="text-sm text-center text-gray-500 mb-6">
          Manage your daily tasks efficiently
        </p>

        {/* Input Section */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="What needs to be done?"
            className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button
            onClick={addTask}
            className="bg-blue-600 hover:bg-blue-700 transition text-white px-5 py-2 rounded-lg font-medium"
          >
            Add
          </button>
        </div>

        {/* Task List */}
        <ul className="mt-6 space-y-3">
          {tasks.length === 0 && (
            <p className="text-center text-gray-400 text-sm">
              No tasks added yet
            </p>
          )}

          {tasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              toggleTask={toggleTask}
            />
          ))}
        </ul>

      </div>
    </div>
  );
}

export default App;
