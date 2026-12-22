import { useQuery } from "@tanstack/react-query";
import useAxios from "./useAxios";

export default function useMe() {
  const api = useAxios();
  return useQuery({
    queryKey: ["me"],
    queryFn: async () => (await api.get("/auth/me")).data.data,
  });
}
