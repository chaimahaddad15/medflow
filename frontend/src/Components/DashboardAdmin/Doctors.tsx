import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch, FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import { toast } from "react-hot-toast";
import axios from "axios";
import clsx from "clsx";
import Swal from "sweetalert2";
import Sidebar from "../Layout/Sidebar";
import Header from "../Layout/Header";

interface Doctor {
  id: number;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: string;
  createdAt: string;
  createdById: number;
}

export default function Doctors() {
  const nav = useNavigate();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

  // 🔹 TOKEN
  const token = localStorage.getItem("token");

  const axiosInstance = axios.create({
    baseURL: "http://127.0.0.1:5000/api",
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
    },
  });

  // 🔹 CURRENT USER FROM LOCALSTORAGE
  const currentUser = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
      return {};
    }
  })();

  const currentUserId = currentUser?.id || null;
  console.log("Current User ID:", currentUserId);

  // 🔹 FETCH DOCTORS
  const fetchDoctors = async () => {
    try {
      const { data } = await axiosInstance.get("/users");

      console.log(
        "All DOCTORS from backend:",
        data.filter((u: any) => u.role === "DOCTOR")
      );

      const filteredDoctors = data
        .filter(
          (user: any) =>
            user.role === "DOCTOR" &&
            String(user.createdById) === String(currentUserId)
        )
        .map((user: any) => ({
          id: user.id,
          username: user.username,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
          createdAt: user.createdAt,
          createdById: user.createdById,
        }));

      setDoctors(filteredDoctors);
    } catch (err) {
      console.error(err);
      toast.error("Impossible de charger les docteurs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  // 🔹 SEARCH FILTER
  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return doctors;
    return doctors.filter((d) =>
      (d.username + " " + d.email).toLowerCase().includes(q)
    );
  }, [doctors, filter]);

  // 🔹 DELETE DOCTOR
  const remove = async (id: number) => {
    const result = await Swal.fire({
      title: "Supprimer ce docteur ?",
      text: "Cette action est irréversible.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Oui, supprimer",
      cancelButtonText: "Annuler",
    });

    if (result.isConfirmed) {
      try {
        await axiosInstance.delete(`/users/${id}`);
        toast.success("Docteur supprimé");
        setDoctors((prev) => prev.filter((u) => u.id !== id));
      } catch (err: any) {
        console.error(err.response?.data || err.message);
        toast.error("Erreur lors de la suppression");
      }
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col lg:pl-64">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">

            {/* HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
              <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
                Docteurs
              </h1>

              <div className="flex items-center gap-4">
                <div className="relative">
                  <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    placeholder="Rechercher un docteur"
                    className={clsx(
                      "pl-10 pr-4 py-2 rounded-xl border bg-white dark:bg-gray-800",
                      "border-gray-300 dark:border-gray-700 text-gray-800 dark:text-white",
                      "focus:ring-2 focus:ring-green-500 focus:outline-none"
                    )}
                  />
                </div>

                <button
                  onClick={() => nav("/admin/doctors/new")}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-green-600 text-white hover:bg-green-700"
                >
                  <FiPlus /> Ajouter
                </button>
              </div>
            </div>

            {/* TABLE */}
            {loading ? (
              <div className="text-center py-10 text-gray-500">Chargement…</div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-10 text-gray-500">
                Aucun docteur trouvé
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-gray-200 dark:border-gray-700">
                    <tr className="text-gray-600 dark:text-gray-400">
                      <th className="px-4 py-3">Nom</th>
                      <th className="px-4 py-3">Email</th>
                      <th className="px-4 py-3">Rôle</th>
                      <th className="px-4 py-3">Créé le</th>
                      <th className="px-4 py-3 text-center">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filtered.map((u) => (
                      <tr
                        key={u.id}
                        className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900/30"
                      >
                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                          {u.firstName} {u.lastName}
                        </td>

                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                          {u.email}
                        </td>

                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                          {u.role}
                        </td>

                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                          {new Date(u.createdAt).toLocaleString()}
                        </td>

                        <td className="px-4 py-3">
                          <div className="flex items-center justify-center gap-3">
                            <button
                              onClick={() => nav(`/admin/doctors/${u.id}/edit`)}
                              className="text-gray-500 hover:text-green-600"
                              title="Modifier"
                            >
                              <FiEdit2 />
                            </button>

                            <button
                              onClick={() => remove(u.id)}
                              className="text-gray-500 hover:text-red-600"
                              title="Supprimer"
                            >
                              <FiTrash2 />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
