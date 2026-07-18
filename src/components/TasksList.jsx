import React from "react";
import { ACTIONS } from "../reducers/taskReducer";

const TasksList = ({ dispatch, tasks }) => {
  return (
    <ul>
      {tasks.map((task) => (
        <li
          key={task.id}
          className="flex justify-between items-center p-3 mb-2 bg-white rounded-lg border border-gray-100 shadow-sm"
        >
          <span
            onClick={() =>
              dispatch({ type: ACTIONS.TOGGLE_TODO, payload: task.id })
            }
            className={
              task.isCompleted
                ? "flex-1 cursor-pointer select-none text-gray-400 line-through italic"
                : "flex-1 cursor-pointer select-none text-gray-700 font-medium"
            }
          >
            {task.isCompleted ? "✓ " : "○ "} {task.text}
          </span>
          <button
            onClick={() =>
              dispatch({ type: ACTIONS.DELETE_TODO, payload: task.id })
            }
            className="w-8 h-8 flex items-center justify-center text-red-500 hover:bg-red-50 rounded-full transition text-lg"
          >
            ×
          </button>
        </li>
      ))}
    </ul>
  );
};

export default TasksList;
