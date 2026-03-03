import { createContext, useContext, useMemo, useState, useCallback } from "react";

const FilterContext = createContext(null);

export function FilterProvider({ children }) {
  const [filter, setFilterState] = useState("all"); // 'all' | 'active' | 'completed'

  const setFilter = useCallback((next) => {
    if (next === "all" || next === "active" || next === "completed") {
      setFilterState(next);
    }
  }, []);

  const value = useMemo(() => ({ filter, setFilter }), [filter, setFilter]);

  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>;
}

export function useFilter() {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error("useFilter must be used within a FilterProvider");
  return ctx;
}