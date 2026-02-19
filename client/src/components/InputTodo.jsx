import React, { useState } from "react";

const InputTodo = ({ onTodoAdded }) => {
  const [description, setDescription] = useState("");

  const onSubmitForm = async e => {
    e.preventDefault();
    if (!description.trim()) return;
    try {
      const body = { description };
      const response = await fetch("http://localhost:5000/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });

      if (response.ok) {
        onTodoAdded(); // Trigger refresh in parent
        setDescription("");
      }
    } catch (err) {
      console.error(err.message);
    }
  };

  return (
    <div className="input-container">
      <form style={{ display: "flex", width: "100%", gap: "10px" }} onSubmit={onSubmitForm}>
        <input
          type="text"
          className="todo-input"
          value={description}
          placeholder="What needs to be done?"
          onChange={e => setDescription(e.target.value)}
        />
        <button className="add-btn">Add</button>
      </form>
    </div>
  );
};

export default InputTodo;
