import { useEffect, useState } from "react";

export default function Todo() {
  const [todos, setTodos] = useState([]);
  const [todo, setTodo] = useState("");

  function handleClick() {
    if (todo.trim() === "") return;

    setTodos((prev) => [...prev, todo]);
    setTodo("");
  }

  function handleDelete(index) {
    setTodos((prev) => prev.filter((_, i) => i !== index));
  }

  useEffect(() => {
    console.log(todos);
  }, [todos]);

  return (
    <div className="main-container">
      <div className="input-container">
        <input
          className="input-box"
          type="text"
          placeholder="enter your todo"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
        />

        <button className="button" onClick={handleClick}>
          submit
        </button>
      </div>

      <div className="todo-list">
        {todos.map((t, i) => (
          <div key={i} className="todo-item">
            <span>{t}</span>
            <button className="delete-btn" onClick={() => handleDelete(i)}>
              X
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
