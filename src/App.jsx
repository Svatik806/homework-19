import React, { useReducer } from "react";
import { initialState, todoReducer } from "./reducers/taskReducer";
import { TodoForm } from "./components/TodoForm";
import "./App.css";
import FilterButtons from "./components/FilterButtons";
import TasksList from "./components/TasksList";

const App = () => {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  const filteredTasks = state.tasks.filter((task) => {
    if (state.filter === "active") return !task.isCompleted;
    if (state.filter === "completed") return task.isCompleted;

    return true;
  });

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-gray-50 rounded-xl shadow-lg border border-gray-100 font-sans">
      <h1 className="text-2xl text-center font-bolt text-gray-800 mb-6">
        Мої задачі
      </h1>
      <TodoForm dispatch={dispatch} />
      <FilterButtons dispatch={dispatch} filter={state.filter} />

      {filteredTasks.length === 0 ? (
        <p className="text-center text-gray-400 text-sm mt-4">Тут поки що нічого немає</p>
      ) : (
        <TasksList dispatch={dispatch} tasks={filteredTasks} />
      )}
    </div>
  );
};

export default App;
