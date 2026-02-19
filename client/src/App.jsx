import React, { useState, useEffect } from "react";
import "./App.css";
import InputTodo from "./components/InputTodo";
import ListTodos from "./components/ListTodos";

function App() {
  const [todos, setTodos] = useState([]);

  const getTodos = async () => {
    try {
      const response = await fetch("http://localhost:5000/todos");
      const jsonData = await response.json();
      if (Array.isArray(jsonData)) {
        setTodos(jsonData);
      } else {
        console.error("Failed to fetch todos:", jsonData);
        setTodos([]); 
      }
    } catch (err) {
      console.error(err.message);
    }
  };

  useEffect(() => {
    getTodos();
  }, []);

  return (
    <div className="app-container">
      <div className="title">Task Master</div>
      <InputTodo onTodoAdded={getTodos} />
      <ListTodos todos={todos} setTodos={setTodos} onTodoUpdated={getTodos} />
    </div>
  );
}

export default App;
