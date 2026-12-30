import { useSelector } from "react-redux";

export function useAsyncStatus(sliceSelector) {
  const { status, error, items } = useSelector(sliceSelector);
  return {
    status,
    error,
    isLoading: status === "loading",
    isError: status === "failed",
    isEmpty: status === "succeeded" && Array.isArray(items) && items.length === 0,
  };
}
