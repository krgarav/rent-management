import { api } from "@/lib/axios";

export const login = async (data: { email: string; password: string }) => {
  const response = await api.post("/auth/login", data, {
    withCredentials: true,
  });

  return response.data;
};

export const getMe = async () => {
  const response = await api.get("/auth/me", {
    withCredentials: true,
  });

  return response.data;
};
