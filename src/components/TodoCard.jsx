import { useEffect, useState } from "react";

const STORAGE_KEY = "simple-react-practice-todos";

const DEFAULT_TODOS = [
  { id: 1, text: "Explore src/App.jsx", done: true },
  { id: 2, text: "Modify CounterCard step sizes", done: false },
  { id: 3, text: "Ask Antigravity to add a new feature", done: false },
];

export function TodoCard() {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_TODOS;
    } catch {
      return DEFAULT_TODOS;
    }
  });
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [todos]);

  const addTodo = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: trimmed, done: false },
    ]);
    setInput("");
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    );
  };

  const removeTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.done;
    if (filter === "done") return todo.done;
    return true;
  });

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <section className="card" aria-label="Practice checklist">
      <div className="card-header">
        <h2 className="card-title">Practice Checklist</h2>
        <span className="badge">{remaining} left</span>
      </div>

      <form className="todo-form" onSubmit={addTodo}>
        <input
          className="todo-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a practice task..."
          aria-label="New practice task"
        />
        <button
          type="submit"
          className="btn btn-primary"
          style={{ flex: "0 0 auto" }}
        >
          Add
        </button>
      </form>

      <div className="todo-filters" role="group" aria-label="Filter tasks">
        {["all", "active", "done"].map((tab) => (
          <button
            key={tab}
            type="button"
            className={`pill ${filter === tab ? "active" : ""}`}
            onClick={() => setFilter(tab)}
          >
            {tab[0].toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {filteredTodos.length === 0 ? (
        <div className="empty-state">No tasks in this view.</div>
      ) : (
        <ul className="todo-list">
          {filteredTodos.map((todo) => (
            <li key={todo.id} className="todo-item">
              <label className={`todo-label ${todo.done ? "done" : ""}`}>
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span>{todo.text}</span>
              </label>
              <button
                type="button"
                className="delete-btn"
                onClick={() => removeTodo(todo.id)}
                aria-label={`Delete ${todo.text}`}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
