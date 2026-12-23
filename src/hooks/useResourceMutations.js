import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import useAxios from "./useAxios";

const getMessage = (error) =>
  error?.response?.data?.message || error?.message || "Something went wrong";

const isFormData = (value) =>
  typeof FormData !== "undefined" && value instanceof FormData;

const multipartConfig = {
  headers: { "Content-Type": undefined },
  transformRequest: [
    (data, headers) => {
      if (isFormData(data)) {
        if (headers) {
          delete headers["Content-Type"];
          delete headers["content-type"];
        }
        return data;
      }
      return data;
    },
  ],
};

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
    mutationFn: async (payload) => {
      const config = isFormData(payload) ? multipartConfig : undefined;
      const response = await api.post(`/${resource}`, payload, config);
      return response.data?.data ?? response.data;
    },
    ...options(messages.create || "Created successfully"),
  });

  const update = useMutation({
    mutationFn: async ({ id, data, ...rest }) => {
      const payload = isFormData(data) ? data : { ...rest, ...(data || {}) };
      const config = isFormData(payload) ? multipartConfig : undefined;
      const response = await api.put(`/${resource}/${id}`, payload, config);
      return response.data?.data ?? response.data;
    },
    ...options(messages.update || "Updated successfully"),
  });

  const remove = useMutation({
    mutationFn: async (id) => {
      const response = await api.delete(`/${resource}/${id}`);
      return response.data?.data ?? response.data;
    },
    ...options(messages.remove || "Deleted successfully"),
  });

  return { create, update, remove };
}
