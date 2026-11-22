import { useQuery } from "@tanstack/react-query";
import { getCompare } from "../api/compare-api";

export function useCompare() {
  return useQuery({ queryKey: ["compare"], queryFn: getCompare });
}
