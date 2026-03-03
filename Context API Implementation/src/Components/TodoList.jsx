import { useTodos } from "../contexts/TodoContext";
import { useFilter } from "../contexts/FilterContext";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const { todos, clearCompleted } = useTodos();
  const { filter } = useFilter();

  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  return (
    <div>
      <ul className="list">
        {filtered.length === 0 ? (
          <p className="empty">No todos yet! Add one above.</p>
        ) : (
          filtered.map((todo) => <TodoItem key={todo.id} todo={todo} />)
        )}
      </ul>

      <div className="row">
        <button type="button" onClick={clearCompleted}>
          Clear Completed
        </button>
      </div>
    </div>
  );
}