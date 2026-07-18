import React from "react";
import { ACTIONS } from "../reducers/taskReducer";

const FilterButtons = ({ dispatch, filter }) => {
  return (
    <div className="flex gap-1 mb-6 bg-gray-200 p-1 rounded-lg">
      <button
        className={
          filter === "all"
            ? "flex-1 py-1.5 bg-white text-gray-800 text-sm font-medium rounded-md shadow-sm transition"
            : "flex-1 py-1.5 text-gray-500 text-sm font-medium rounded-md hover:text-gray-800 transition"
        }
        onClick={() => dispatch({ type: ACTIONS.SET_FILTER, payload: "all" })}
      >
        Всі
      </button>

      <button
        className={
          filter === "active"
            ? "flex-1 py-1.5 bg-white text-gray-800 text-sm font-medium rounded-md shadow-sm transition"
            : "flex-1 py-1.5 text-gray-500 text-sm font-medium rounded-md hover:text-gray-800 transition"
        }
        onClick={() =>
          dispatch({ type: ACTIONS.SET_FILTER, payload: "active" })
        }
      >
        Активні
      </button>

      <button
        className={
          filter === "completed"
            ? "flex-1 py-1.5 bg-white text-gray-800 text-sm font-medium rounded-md shadow-sm transition"
            : "flex-1 py-1.5 text-gray-500 text-sm font-medium rounded-md hover:text-gray-800 transition"
        }
        onClick={() =>
          dispatch({ type: ACTIONS.SET_FILTER, payload: "completed" })
        }
      >
        Виконані
      </button>
    </div>
  );
};

export default FilterButtons;
