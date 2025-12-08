import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import axios from "axios";
import Sidebar from "../Layout/Sidebar";
import Header from "../Layout/Header";

export default function EditReceptionnist() {
  const { id } = useParams();
  const nav = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    username: "",
    firstName: "",
    lastName: "",
    email: "",
    role: "",
  });

  const token = localStorage.getItem("token");

  const axiosInstance = axios.create({
    baseURL: "http://127.0.0.1:5000/api",
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
    },
  });

  /** Load user data */
  const fetchUser = async () => {
    try {
      const { data } = await axiosInstance.get(`/users/${id}`);

      setForm({
        username: data.username || "",
        firstName: data.firstName || "",
        lastName: data.lastName || "",
        email: data.email || "",
        role: data.role || "",
      });
    } catch (err) {
      toast.error("Impossible de charger l'utilisateur");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, [id]);

  /** Patch update */
  const submit = async () => {
    setSaving(true);

    try {
      await axiosInstance.patch(`/users/${id}`, form);
      toast.success("Utilisateur mis à jour !");
      nav("/admin/doctors");
    } catch (err: any) {
      console.error(err.response?.data || err.message);
      toast.error("Erreur lors de la mise à jour.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-gray-600">
        Chargement…
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />

      <div className="flex-1 flex flex-col lg:pl-64">
        <Header />

        <main className="flex-1 overflow-y-auto p-8 max-w-3xl mx-auto">
          <h1 className="text-3xl font-semibold text-gray-800 dark:text-white mb-8">
            Modifier l’utilisateur
          </h1>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md space-y-4">
            <div>
              <label className="block mb-1 text-gray-600 dark:text-gray-300">
                Nom d’utilisateur
              </label>
              <input
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-600 dark:text-gray-300">
                Prénom
              </label>
              <input
                value={form.firstName}
                onChange={(e) =>
                  setForm({ ...form, firstName: e.target.value })
                }
                className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-600 dark:text-gray-300">
                Nom
              </label>
              <input
                value={form.lastName}
                onChange={(e) =>
                  setForm({ ...form, lastName: e.target.value })
                }
                className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-600 dark:text-gray-300">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-600 dark:text-gray-300">
                Rôle
              </label>
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
              >
                <option value="RECEPTIONIST">Receptionist</option>
              </select>
            </div>

            <button
              onClick={submit}
              disabled={saving}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl mt-6 disabled:opacity-50"
            >
              {saving ? "Enregistrement…" : "Enregistrer"}
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
