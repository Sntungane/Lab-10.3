import ThemeToggleButton from "./components/ThemeToggleButton";
import TodoInput from "./components/TodoInput";
import FilterButtons from "./components/FilterButtons";
import TodoList from "./components/TodoList";
import { useTheme } from "./contexts/ThemeContext";
import "./App.css";

export default function App() {
  const { theme } = useTheme();

  return (
    <div className={`app ${theme}`}>
      <header className="header">
        <h1>Todo App (Context API)</h1>
        <ThemeToggleButton />
      </header>

      <TodoInput />
      <FilterButtons />
      <TodoList />
    </div>
  );
}