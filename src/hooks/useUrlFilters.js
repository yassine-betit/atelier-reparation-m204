import { useSearchParams } from "react-router-dom";

export function useUrlFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = {
    q: searchParams.get("q") || "",
    status: searchParams.get("status") || "ALL",
    priority: searchParams.get("priority") || "ALL",
  };

  const setFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === "ALL") next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  return { filters, setFilter };
}
