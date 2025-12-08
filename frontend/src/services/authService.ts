// src/services/authService.ts

const API_BASE = "http://127.0.0.1:5000/api";

export interface LoginPayload {
  username: string;
  password: string;
}

export const loginService = async (payload: LoginPayload) => {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const json = await res.json();

  if (!res.ok) {
    throw new Error(json.message || "Login failed");
  }

  // Save token + user in localStorage
  localStorage.setItem("token", json.access_token);
  localStorage.setItem("user", JSON.stringify(json.user));

  return json;
};
