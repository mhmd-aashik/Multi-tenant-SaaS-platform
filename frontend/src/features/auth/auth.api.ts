import { api } from "@/lib/api";

import type {
  User,
  LoginInput,
  RegisterInput,
  LoginResponse,
} from "@/types/auth";

export async function login(input: LoginInput) {
  const { data } = await api.post<LoginResponse>("/auth/login", input);

  return data;
}

export async function register(input: RegisterInput) {
  const { data } = await api.post<User>("/auth/register", input);

  return data;
}

export async function getMe() {
  const { data } = await api.get<User>("/auth/me");

  return data;
}

export async function logout() {
  await api.post("/auth/logout");
}
