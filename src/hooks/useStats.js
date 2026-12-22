import { useQuery } from "@tanstack/react-query";
import useAxios from "./useAxios";

export default function useStats() {
  const api = useAxios();
  return useQuery({
    queryKey: ["stats"],
    queryFn: async () => (await api.get("/stats")).data.data,
  });
}
