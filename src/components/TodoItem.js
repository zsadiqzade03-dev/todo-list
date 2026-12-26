import React from "react";

function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""}`}>

      <button
        className="check-button"
        onClick={() => toggleTodo(todo.id)}
      >
        {todo.completed ? "✓" : ""}
      </button>

      <span className="todo-text">
        {todo.text}
      </span>

      <button
        className="delete-button"
        onClick={() => deleteTodo(todo.id)}
      >
        ×
      </button>

    </div>
  );
}

export default TodoItem;
