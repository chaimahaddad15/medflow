import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch, FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import { toast } from "react-hot-toast";
<<<<<<< HEAD
import axios from "axios";
=======
>>>>>>> update2
import clsx from "clsx";
import Swal from "sweetalert2";
import Sidebar from "../Layout/Sidebar";
import Header from "../Layout/Header";
<<<<<<< HEAD
=======
import { useUsersByAddedBy } from "../../hooks/useUsersByAddedBy";
import axios from "axios";
>>>>>>> update2

interface Doctor {
  id: number;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: string;
  createdAt: string;
<<<<<<< HEAD
  createdById: number;
=======
  addedBy: string;
>>>>>>> update2
}

export default function Doctors() {
  const nav = useNavigate();
<<<<<<< HEAD
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

  // 🔹 TOKEN
=======
  const [filter, setFilter] = useState("");

  // 🔹 CURRENT USER
  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const currentUserId = currentUser?.id?.toString() || ""; // ensure string
>>>>>>> update2
  const token = localStorage.getItem("token");

  const axiosInstance = axios.create({
    baseURL: "http://127.0.0.1:5000/api",
<<<<<<< HEAD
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
=======
    headers: { Authorization: token ? `Bearer ${token}` : "" },
  });

  // 🔹 FETCH USERS ADDED BY CURRENT USER
  const { data: users = [], loading, error, refetch } = useUsersByAddedBy(currentUserId);

  // Refetch when current user ID changes
  useEffect(() => {
    if (currentUserId) refetch();
  }, [currentUserId]);

  // 🔹 FILTER ONLY DOCTORS + SEARCH
  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    return users
      .filter((u: Doctor) => u.role === "DOCTOR") // <-- only doctors
      .filter((u: Doctor) =>
        q ? (u.username + " " + u.email).toLowerCase().includes(q) : true
      );
  }, [filter, users]);
>>>>>>> update2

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

<<<<<<< HEAD
    if (result.isConfirmed) {
      try {
        await axiosInstance.delete(`/users/${id}`);
        toast.success("Docteur supprimé");
        setDoctors((prev) => prev.filter((u) => u.id !== id));
      } catch (err: any) {
        console.error(err.response?.data || err.message);
        toast.error("Erreur lors de la suppression");
      }
=======
    if (!result.isConfirmed) return;

    try {
      await axiosInstance.delete(`/users/${id}`);
      toast.success("Docteur supprimé");
      refetch();
    } catch (err: any) {
      console.error(err);
      toast.error("Erreur lors de la suppression");
>>>>>>> update2
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col lg:pl-64">
        <Header />
<<<<<<< HEAD
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">

            {/* HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
=======

        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            {/* HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
>>>>>>> update2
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
<<<<<<< HEAD
                      "focus:ring-2 focus:ring-green-500 focus:outline-none"
=======
                      "focus:ring-2 focus:ring-green-500"
>>>>>>> update2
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
<<<<<<< HEAD
=======
            ) : error ? (
              <div className="text-center py-10 text-red-500">
                Erreur lors du chargement
              </div>
>>>>>>> update2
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
<<<<<<< HEAD
                    {filtered.map((u) => (
=======
                    {filtered.map((u: Doctor) => (
>>>>>>> update2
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
<<<<<<< HEAD
                              title="Modifier"
=======
>>>>>>> update2
                            >
                              <FiEdit2 />
                            </button>

                            <button
                              onClick={() => remove(u.id)}
                              className="text-gray-500 hover:text-red-600"
<<<<<<< HEAD
                              title="Supprimer"
=======
>>>>>>> update2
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
