import { useQuery } from "@tanstack/react-query";
import useAxios from "./useAxios";

export default function useResourceList(resource, options = {}) {
  const api = useAxios();
  return useQuery({
    queryKey: [resource],
    queryFn: async () => (await api.get(`/${resource}`)).data.data,
    ...options,
  });
}
