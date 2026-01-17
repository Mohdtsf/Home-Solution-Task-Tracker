const TaskItem = ({ task, toggleTask }) => {
    return (
        <li className="flex items-center justify-between bg-gray-50 border rounded-xl px-4 py-3 hover:shadow-sm transition">

            <div>
                <p
                    className={`font-medium ${task.completed
                        ? "line-through text-gray-400"
                        : "text-gray-800"
                        }`}
                >
                    {task.text}
                </p>

                <span
                    className={`inline-block mt-1 text-xs px-2 py-0.5 rounded-full ${task.completed
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                        }`}
                >
                    {task.completed ? "Completed" : "Pending"}
                </span>
            </div>

            <button
                onClick={() => toggleTask(task.id)}
                className={`text-sm font-semibold px-3 py-1 rounded-lg transition ${task.completed
                    ? "bg-gray-300 text-gray-700 cursor-not-allowed"
                    : "bg-green-500 hover:bg-green-600 text-white"
                    }`}
                disabled={task.completed}
            >
                {task.completed ? "Done" : "Mark as Done"}
            </button>
        </li>
    );
};

export default TaskItem;
