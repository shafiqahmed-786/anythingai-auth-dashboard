import { useState } from "react";

function TaskItem({ task, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [editedStatus, setEditedStatus] = useState(task.status);

  const handleUpdate = () => {
    onUpdate(task._id, {
      title: editedTitle,
      status: editedStatus,
    });
    setIsEditing(false);
  };

  return (
    <div className="bg-white p-4 rounded shadow-sm hover:shadow-md transition mb-4">
      {isEditing ? (
        <>
          <input
            className="border p-2 w-full mb-2 rounded"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
          />

          <select
            className="border p-2 w-full mb-3 rounded"
            value={editedStatus}
            onChange={(e) => setEditedStatus(e.target.value)}
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          <div className="flex gap-2">
            <button
              onClick={handleUpdate}
              className="bg-blue-500 text-white px-4 py-1 rounded"
            >
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-400 text-white px-4 py-1 rounded"
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-semibold text-lg">{task.title}</h3>
            <p className="text-sm capitalize text-gray-500">
              {task.status}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setIsEditing(true)}
              className="text-blue-500 font-medium"
            >
              Edit
            </button>

            <button
              onClick={() => {
                if (window.confirm("Are you sure?")) {
                  onDelete(task._id);
                }
              }}
              className="text-red-500 font-medium"
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TaskItem;
