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
<<<<<<< HEAD

export const requestPasswordReset = async (email: string) => {
  const res = await fetch(`${API_BASE}/auth/forgot-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  const json = await res.json();

  if (!res.ok) {
    throw new Error(json.message || "Failed to send reset email");
  }

  return json;
};

export const resetPassword = async (token: string, password: string) => {
  const res = await fetch(`${API_BASE}/auth/reset-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token, password }),
  });

  const json = await res.json();

  if (!res.ok) {
    throw new Error(json.message || "Failed to reset password");
  }

  return json;
};
=======
>>>>>>> update2
