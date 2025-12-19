

import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/view")
      .then(res => res.json())
      .then(data => setTodos(data));
  }, []);

  const handleSubmit = () => {
    if (!title.trim()) return;

  
    if (editId) {
      
      setTodos(prev =>
        prev.map(todo =>
          todo.id === editId ? { ...todo, title } : todo
        )
      );

      
      fetch(`http://localhost:5000/update/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title })
      });

      setEditId(null);
      setTitle("");
      fetchTodos();
    }

    else {
      fetch("http://localhost:5000/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title })
      })
        .then(() => fetch("http://localhost:5000/view"))
        .then(res => res.json())
        .then(data => setTodos(data));

      setTitle("");
    }
  };

  const deleteTodo = id => {
    
    setTodos(prev => prev.filter(todo => todo.id !== id));

    fetch(`http://localhost:5000/todos/${id}`, {
      method: "DELETE"
    });
  };

  const toggleTodo = id => {
    
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );

    fetch(`http://localhost:5000/toggle/${id}`, {
      method: "PUT"
    });
  };

  const editTodo = todo => {
    setEditId(todo.id);
    setTitle(todo.title);
  };

  return (
    <div className="app">
      <div className="card">
        <h1>📝 Todo List</h1>

        <div className="input-box">
          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Enter todo..."
          />
          <button onClick={handleSubmit}>
            {editId ? "Update" : "Add"}
          </button>
        </div>

        <ul>
          {todos.map(todo => (
            <li key={todo.id} className={todo.completed ? "done" : ""}>
              <span onClick={() => toggleTodo(todo.id)}>
                {todo.title}
              </span>

              <div className="actions">
                <button className="edit" onClick={() => editTodo(todo)}>
                  ✏️
                </button>
                <button className="delete" onClick={() => deleteTodo(todo.id)}>
                  ❌
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
