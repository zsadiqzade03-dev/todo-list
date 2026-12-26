import React from "react";
import TodoItem from "./TodoItem";

function TodoList({ todos, toggleTodo, deleteTodo }) {
  return (
    <div className="todo-list">

      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
        />
      ))}

      {todos.length === 0 && (
        <p className="empty-message">
          No tasks yet. Add your first task!
        </p>
      )}

    </div>
  );
}

export default TodoList;
