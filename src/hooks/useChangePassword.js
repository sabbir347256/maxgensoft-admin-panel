import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import useAxios from "./useAxios";

export default function useChangePassword() {
  const api = useAxios();

  return useMutation({
    mutationFn: async (values) => (await api.patch("/auth/change-password", values)).data.data,
    onSuccess: (data) => {
      if (data?.token) localStorage.setItem("token", data.token);
      toast.success("Password changed successfully");
    },
    onError: (error) => toast.error(error?.response?.data?.message || "Could not change password"),
  });
}
