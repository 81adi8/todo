import React from "react";
import EditTodo from "./EditTodo";

const ListTodos = ({ todos, setTodos, onTodoUpdated }) => {
  // We can use optimistic updates or re-fetch.
  // Using re-fetch for simplicity and consistency with EditTodo.
  
  const deleteTodo = async id => {
    try {
      const response = await fetch(`http://localhost:5000/todos/${id}`, {
        method: "DELETE"
      });

      if (response.ok) {
        // Optimistic update
        setTodos(todos.filter(todo => todo.todo_id !== id));
      }
    } catch (err) {
      console.error(err.message);
    }
  };

  const toggleComplete = async (todo) => {
    try {
        const body = { completed: !todo.completed };
        const response = await fetch(
            `http://localhost:5000/todos/${todo.todo_id}`,
            {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body)
            }
        );
        
        if (response.ok) {
            onTodoUpdated(); // Re-fetch to get updated state
        }
    } catch (err) {
        console.error(err.message);
    }
  };

  return (
    <div className="list-container">
      {Array.isArray(todos) && todos.map(todo => (
        <div className="todo-item" key={todo.todo_id}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
            <input 
                type="checkbox" 
                checked={todo.completed || false} 
                onChange={() => toggleComplete(todo)}
                style={{ width: '20px', height: '20px', cursor: 'pointer', accentColor: '#4361ee' }}
            />
            <span 
                className="todo-content" 
                style={{ 
                    textDecoration: todo.completed ? 'line-through' : 'none',
                    opacity: todo.completed ? 0.5 : 1
                }}
            >
                {todo.description}
            </span>
          </div>
          
          <div className="todo-actions">
            <EditTodo todo={todo} onTodoUpdated={onTodoUpdated} />
            <button
              className="action-btn delete-btn"
              onClick={() => deleteTodo(todo.todo_id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ListTodos;
