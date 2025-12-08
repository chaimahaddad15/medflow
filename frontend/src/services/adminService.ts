// src/services/adminService.ts

const API_BASE = "http://127.0.0.1:5000/api";

class AdminService {
  async createAdminBySuperadmin(payload: any) {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_BASE}/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token ? `Bearer ${token}` : "",
      },
      body: JSON.stringify(payload),
    });

    const json = await res.json();

    if (!res.ok)      {
      throw new Error(json.message || "Erreur lors de la création de l'utilisateur.");
    }

    return json;
  }
}

export default new AdminService();
