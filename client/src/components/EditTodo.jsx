import React, { useState } from "react";

const EditTodo = ({ todo, onTodoUpdated }) => {
  const [description, setDescription] = useState(todo.description);
  const [isOpen, setIsOpen] = useState(false);

  const updateDescription = async e => {
    e.preventDefault();
    try {
      const body = { description };
      const response = await fetch(
        `http://localhost:5000/todos/${todo.todo_id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body)
        }
      );

      if (response.ok) {
        onTodoUpdated();
        setIsOpen(false);
      }
    } catch (err) {
      console.error(err.message);
    }
  };

  return (
    <>
      <button
        type="button"
        className="action-btn edit-btn"
        onClick={() => setIsOpen(true)}
      >
        Edit
      </button>

      {isOpen && (
        <div className="modal-overlay" onClick={() => setIsOpen(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">Edit Todo</div>
            <input
              type="text"
              className="todo-input"
              value={description}
              onChange={e => setDescription(e.target.value)}
              autoFocus
            />
            <div className="modal-actions">
              <button
                type="button"
                className="action-btn close-btn"
                onClick={() => setIsOpen(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="action-btn edit-btn"
                onClick={e => updateDescription(e)}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EditTodo;
