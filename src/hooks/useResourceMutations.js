import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import useAxios from "./useAxios";

const getMessage = (error) => error?.response?.data?.message || error?.message || "Something went wrong";

export default function useResourceMutations(resource, messages = {}) {
  const api = useAxios();
  const queryClient = useQueryClient();

  const options = (successMessage) => ({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [resource] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
      toast.success(successMessage);
    },
    onError: (error) => toast.error(getMessage(error)),
  });

  const create = useMutation({
    mutationFn: async (payload) => (await api.post(`/${resource}`, payload)).data.data,
    ...options(messages.create || "Created successfully"),
  });

  const update = useMutation({
    mutationFn: async ({ id, ...payload }) => (await api.put(`/${resource}/${id}`, payload)).data.data,
    ...options(messages.update || "Updated successfully"),
  });

  const remove = useMutation({
    mutationFn: async (id) => (await api.delete(`/${resource}/${id}`)).data.data,
    ...options(messages.remove || "Deleted successfully"),
  });

  return { create, update, remove };
}
