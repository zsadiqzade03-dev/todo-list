import React, { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import ConfirmModal from "./components/ConfirmModal";
import "./App.css";

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [selectedTodo, setSelectedTodo] = useState(null);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false
    };

    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const deleteTodo = () => {
    setTodos(
      todos.filter((todo) => todo.id !== selectedTodo)
    );

    setSelectedTodo(null);
  };

  return (
    <div className="app">
      <div className="todo-container">

        <h1>Todo List</h1>

        <TodoForm addTodo={addTodo} />

        <TodoList
          todos={todos}
          toggleTodo={toggleTodo}
          deleteTodo={setSelectedTodo}
        />

      </div>

      {selectedTodo !== null && (
        <ConfirmModal
          onYes={deleteTodo}
          onNo={() => setSelectedTodo(null)}
        />
      )}
    </div>
  );
}

export default App;
