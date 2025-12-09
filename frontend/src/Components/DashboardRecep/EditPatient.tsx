import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import axios from "axios";
import Sidebar from "../Layout/Sidebar";
import Header from "../Layout/Header";

export default function EditPatient() {
  const { id } = useParams();
  const nav = useNavigate();
<<<<<<< HEAD
  
  // Déterminer les routes selon le rôle
  const user = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('user') || '{}') : {};
  const isReceptionist = user?.role === 'RECEPTIONIST';
  const basePath = isReceptionist ? '/reception/patients' : '/admin/patients';
=======
>>>>>>> update2

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    address: "",
    condition: "",
    status: "ACTIVE",
  });

  const token = localStorage.getItem("token");

  const axiosInstance = axios.create({
    baseURL: "http://127.0.0.1:5000/api",
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
    },
  });

  /** Load patient data */
  const fetchPatient = async () => {
    try {
      const { data } = await axiosInstance.get(`/patients/${id}`);
      setForm({
        firstName: data.firstName || "",
        lastName: data.lastName || "",
        email: data.email || "",
        phone: data.phone || "",
        dateOfBirth: data.dateOfBirth ? data.dateOfBirth.split("T")[0] : "",
        gender: data.gender || "",
        address: data.address || "",
        condition: data.condition || "",
        status: data.status || "ACTIVE",
      });
    } catch (err) {
      toast.error("Impossible de charger le patient");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatient();
  }, [id]);

  /** Patch update */
  const submit = async () => {
    setSaving(true);
    try {
      await axiosInstance.patch(`/patients/${id}`, form);
      toast.success("Patient mis à jour !");
<<<<<<< HEAD
      nav(basePath);
=======
      nav("/recep/patients");
>>>>>>> update2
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
            Modifier le patient
          </h1>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md space-y-4">
            <div>
              <label className="block mb-1 text-gray-600 dark:text-gray-300">
                Prénom
              </label>
              <input
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-600 dark:text-gray-300">
                Nom
              </label>
              <input
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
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
                Téléphone
              </label>
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-600 dark:text-gray-300">
                Date de naissance
              </label>
              <input
                type="date"
                value={form.dateOfBirth}
                onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
                className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-600 dark:text-gray-300">
                Sexe
              </label>
              <select
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
                className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
              >
                <option value="">Sélectionner</option>
                <option value="MALE">Homme</option>
                <option value="FEMALE">Femme</option>
                <option value="OTHER">Autre</option>
              </select>
            </div>

            <div>
              <label className="block mb-1 text-gray-600 dark:text-gray-300">
                Adresse
              </label>
              <input
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-600 dark:text-gray-300">
                Condition médicale
              </label>
              <input
                value={form.condition}
                onChange={(e) => setForm({ ...form, condition: e.target.value })}
                className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-600 dark:text-gray-300">
                Statut
              </label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
              >
                <option value="ACTIVE">Actif</option>
                <option value="INACTIVE">Inactif</option>
                <option value="ARCHIVED">Archivé</option>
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
