import { useState } from "react";
import { useTodos } from "../contexts/TodoContext";

export default function TodoItem({ todo }) {
  const { toggleTodo, deleteTodo, editTodo } = useTodos();
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  function save() {
    editTodo(todo.id, draft);
    setIsEditing(false);
  }

  return (
    <li className="todo">
      <label className="left">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
        />
        {!isEditing ? (
          <span className={todo.completed ? "done" : ""}>{todo.text}</span>
        ) : (
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") save();
              if (e.key === "Escape") {
                setDraft(todo.text);
                setIsEditing(false);
              }
            }}
            autoFocus
          />
        )}
      </label>

      <div className="right">
        {!isEditing ? (
          <button type="button" onClick={() => setIsEditing(true)}>
            Edit
          </button>
        ) : (
          <button type="button" onClick={save}>
            Save
          </button>
        )}
        <button type="button" onClick={() => deleteTodo(todo.id)}>
          Delete
        </button>
      </div>
    </li>
  );
}