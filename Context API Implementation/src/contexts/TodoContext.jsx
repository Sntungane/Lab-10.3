import { createContext, useContext, useEffect, useMemo, useReducer, useCallback } from "react";

const TodoContext = createContext(null);

const STORAGE_KEY = "todos_v1";

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function todoReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const text = action.payload.text.trim();
      if (!text) return state;

      const newTodo = {
        id: crypto.randomUUID ? crypto.randomUUID() : Date.now(),
        text,
        completed: false,
      };
      return [newTodo, ...state];
    }

    case "TOGGLE": {
      const id = action.payload.id;
      return state.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
    }

    case "DELETE": {
      const id = action.payload.id;
      return state.filter((t) => t.id !== id);
    }

    case "EDIT": {
      const { id, newText } = action.payload;
      const trimmed = newText.trim();
      if (!trimmed) return state; // ignore blank edits
      return state.map((t) => (t.id === id ? { ...t, text: trimmed } : t));
    }

    case "CLEAR_COMPLETED": {
      return state.filter((t) => !t.completed);
    }

    case "SET_ALL": {
      return Array.isArray(action.payload) ? action.payload : state;
    }

    default:
      return state;
  }
}

export function TodoProvider({ children }) {
  const [todos, dispatch] = useReducer(todoReducer, [], loadTodos);

  // persist
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // ignore storage errors
    }
  }, [todos]);

  const addTodo = useCallback((text) => dispatch({ type: "ADD", payload: { text } }), []);
  const toggleTodo = useCallback((id) => dispatch({ type: "TOGGLE", payload: { id } }), []);
  const deleteTodo = useCallback((id) => dispatch({ type: "DELETE", payload: { id } }), []);
  const editTodo = useCallback(
    (id, newText) => dispatch({ type: "EDIT", payload: { id, newText } }),
    []
  );
  const clearCompleted = useCallback(() => dispatch({ type: "CLEAR_COMPLETED" }), []);

  const value = useMemo(
    () => ({ todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted }),
    [todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted]
  );

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}

export function useTodos() {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error("useTodos must be used within a TodoProvider");
  return ctx;
}