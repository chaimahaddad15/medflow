import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch, FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import { toast } from "react-hot-toast";
import axios from "axios";
import clsx from "clsx";
import Swal from "sweetalert2";
import Sidebar from "../Layout/Sidebar";
import Header from "../Layout/Header";

interface Patient {
  id: string;
  patientId: string;
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  status: string;
  createdAt: string;
}

export default function Patients() {
  const nav = useNavigate();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

<<<<<<< HEAD
  // Déterminer les routes selon le rôle
  const user = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('user') || '{}') : {};
  const isReceptionist = user?.role === 'RECEPTIONIST';
  const basePath = isReceptionist ? '/reception/patients' : '/admin/patients';

=======
>>>>>>> update2
  const token = localStorage.getItem("token");

  const axiosInstance = axios.create({
    baseURL: "http://127.0.0.1:5000/api",
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
    },
  });

  /** Fetch all patients */
  const fetchPatients = async () => {
    try {
      const { data } = await axiosInstance.get("/patients");
      setPatients(data);
    } catch (err) {
      console.error(err);
      toast.error("Impossible de charger les patients");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  /** Filter patients by name, email, or phone */
  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return patients;
    return patients.filter(
      (p) =>
        `${p.firstName} ${p.lastName} ${p.email || ""} ${p.phone || ""}`
          .toLowerCase()
          .includes(q)
    );
  }, [patients, filter]);

  /** Delete patient */
  const remove = async (id: string) => {
    const result = await Swal.fire({
      title: "Supprimer ce patient ?",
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
        await axiosInstance.delete(`/patients/${id}`);
        toast.success("Patient supprimé");
        setPatients((prev) => prev.filter((p) => p.id !== id));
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
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
              <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
                Patients
              </h1>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    placeholder="Rechercher par nom, email ou téléphone"
                    className={clsx(
                      "pl-10 pr-4 py-2 rounded-xl border bg-white dark:bg-gray-800",
                      "border-gray-300 dark:border-gray-700 text-gray-800 dark:text-white",
                      "focus:ring-2 focus:ring-green-500 focus:outline-none"
                    )}
                  />
                </div>
                <button
<<<<<<< HEAD
                  onClick={() => nav(`${basePath}/new`)}
=======
                  onClick={() => nav("/recep/patients/new")}
>>>>>>> update2
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-green-600 text-white hover:bg-green-700"
                >
                  <FiPlus /> Ajouter
                </button>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-10 text-gray-500">Chargement…</div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-10 text-gray-500">
                Aucun patient trouvé
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-gray-200 dark:border-gray-700">
                    <tr className="text-gray-600 dark:text-gray-400">
                      <th className="px-4 py-3">Nom</th>
                      <th className="px-4 py-3">Email</th>
                      <th className="px-4 py-3">Téléphone</th>
                      <th className="px-4 py-3">Statut</th>
                      <th className="px-4 py-3">Créé le</th>
                      <th className="px-4 py-3 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((p) => (
                      <tr
                        key={p.id}
                        className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900/30"
                      >
                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                          {p.firstName} {p.lastName}
                        </td>
                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                          {p.email || "-"}
                        </td>
                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                          {p.phone || "-"}
                        </td>
                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                          {p.status}
                        </td>
                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                          {new Date(p.createdAt).toLocaleString()}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-center gap-3">
                            <button
                              onClick={() =>
<<<<<<< HEAD
                                nav(`${basePath}/${p.id}/edit`)
=======
                                nav(`/recep/patients/${p.id}/edit`)
>>>>>>> update2
                              }
                              className="text-gray-500 hover:text-green-600"
                              title="Modifier"
                            >
                              <FiEdit2 />
                            </button>
                            <button
                              onClick={() => remove(p.id)}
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
