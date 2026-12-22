import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import useAxios from "./useAxios";

export default function useAuth() {
  const api = useAxios();
  const router = useRouter();

  const login = useMutation({
    mutationFn: async (values) => (await api.post("/auth/login", values)).data.data,
    onSuccess: (data) => {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      toast.success("Welcome back");
      router.replace("/admin");
    },
    onError: (error) => toast.error(error?.response?.data?.message || "Login failed"),
  });

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.replace("/admin/login");
  };

  return { login, logout };
}
