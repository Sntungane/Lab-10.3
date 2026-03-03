import { useState } from "react";
import { useTodos } from "../contexts/TodoContext";

export default function TodoInput() {
  const { addTodo } = useTodos();
  const [text, setText] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    addTodo(text);
    setText("");
  }

  return (
    <form onSubmit={onSubmit} className="row">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
      />
      <button type="submit">Add Todo</button>
    </form>
  );
}