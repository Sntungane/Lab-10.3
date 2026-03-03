import { useFilter } from "../contexts/FilterContext";

export default function FilterButtons() {
  const { filter, setFilter } = useFilter();

  return (
    <div className="row">
      {["all", "active", "completed"].map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className={filter === f ? "active" : ""}
          type="button"
        >
          {f[0].toUpperCase() + f.slice(1)}
        </button>
      ))}
    </div>
  );
}