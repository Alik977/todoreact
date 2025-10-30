import { useEffect, useState } from "react";
import "./TodoApp.css";

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");


  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=10")
      .then((res) => res.json())
      .then((data) => setTodos(data))
      .catch((err) => console.error(err));
  }, []);


  const addTodo = () => {
    if (!newTodo.trim()) return;
    fetch("https://jsonplaceholder.typicode.com/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTodo, completed: false }),
    })
      .then((res) => res.json())
      .then((data) => {
        setTodos([data, ...todos]);
        setNewTodo("");
      });
  };


  const deleteTodo = (id) => {
    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
      method: "DELETE",
    }).then(() => setTodos(todos.filter((todo) => todo.id !== id)));
  };

 
  const updateTodo = (id) => {
    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editText, completed: false }),
    })
      .then((res) => res.json())
      .then((data) => {
        setTodos(todos.map((todo) => (todo.id === id ? data : todo)));
        setEditId(null);
        setEditText("");
      });
  };


  const toggleCompleted = (id, completed) => {
    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !completed }),
    })
      .then((res) => res.json())
      .then((data) => {
        setTodos(
          todos.map((todo) =>
            todo.id === id ? { ...todo, completed: data.completed } : todo
          )
        );
      });
  };

  return (
    <div className="todo-container">
      <h2>📝 To-Do </h2>

      <div className="add-todo">
        <input
          type="text"
          placeholder="Նոր առաջադրանք..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
        />
        <button onClick={addTodo}>Ավելացնել</button>
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className="todo-item">
            <div className="todo-left">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleCompleted(todo.id, todo.completed)}
              />

              {editId === todo.id ? (
                <input
                  className="edit-input"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
              ) : (
                <span
                  className={todo.completed ? "completed" : ""}
                >
                  {todo.title}
                </span>
              )}
            </div>

            <div className="todo-actions">
              {editId === todo.id ? (
                <button className="save" onClick={() => updateTodo(todo.id)}>
                  💾
                </button>
              ) : (
                <>
                  <button
                    className="edit"
                    onClick={() => {
                      setEditId(todo.id);
                      setEditText(todo.title);
                    }}
                  >
                    ✏️
                  </button>
                  <button
                    className="delete"
                    onClick={() => deleteTodo(todo.id)}
                  >
                    X
                  </button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
