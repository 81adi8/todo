const express = require("express");
const app = express();
const cors = require("cors");
const pool = require("./db");

// Middleware
app.use(cors());
app.use(express.json());

// Routes
// Create a todo
app.post("/todos", async (req, res) => {
  try {
    const { description } = req.body;
    const newTodo = await pool.query(
      "INSERT INTO todo (description) VALUES($1) RETURNING *",
      [description]
    );

    res.json(newTodo.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server Error" });
  }
});

// Get all todos
app.get("/todos", async (req, res) => {
  try {
    const allTodos = await pool.query("SELECT * FROM todo ORDER BY todo_id DESC");
    res.json(allTodos.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server Error" });
  }
});

// Get a todo
app.get("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await pool.query("SELECT * FROM todo WHERE todo_id = $1", [
      id
    ]);

    res.json(todo.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server Error" });
  }
});

// Update a todo (completing or editing description)
app.put("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { description, completed } = req.body;

    let updateQuery = "UPDATE todo SET";
    let queryParams = [];
    let queryIndex = 1;

    if (description !== undefined) {
      updateQuery += ` description = $${queryIndex}`;
      queryParams.push(description);
      queryIndex++;
    }

    if (completed !== undefined) {
        if (queryIndex > 1) updateQuery += ",";
      updateQuery += ` completed = $${queryIndex}`;
      queryParams.push(completed);
      queryIndex++;
    }
    
    if (queryParams.length === 0) {
        return res.status(400).json({ error: "No fields to update" });
    }

    updateQuery += ` WHERE todo_id = $${queryIndex} RETURNING *`;
    queryParams.push(id);

    const updateTodo = await pool.query(updateQuery, queryParams);
    
    if (updateTodo.rowCount === 0) {
        return res.status(404).json({ error: "Todo not found" });
    }
    
    res.json(updateTodo.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server Error" });
  }
});

// Delete a todo
app.delete("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleteTodo = await pool.query("DELETE FROM todo WHERE todo_id = $1", [
      id
    ]);
    res.json("Todo was deleted!");
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server Error" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server has started on port ${PORT}`);
});
