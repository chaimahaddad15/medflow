// src/Components/Admin/AddPatient.tsx

import { useState, Fragment } from "react";
import { useNavigate } from "react-router-dom";
import { Transition } from "@headlessui/react";
import { toast } from "react-hot-toast";
import Header from "../Layout/Header";
<<<<<<< HEAD
import Sidebar from "../Layout/Sidebar";
import PatientService from "../../services/patient.service";
=======
import PatientService from "../../services/patientService";
>>>>>>> update2
import { jwtDecode } from "jwt-decode";

type Step = 1 | 2 | 3;

interface PatientForm {
  fullName: string;
  email: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: string;
  address?: string;
  condition?: string;
  status: "ACTIVE" | "INACTIVE" | "ARCHIVED";
}

export default function AddPatient() {
  const nav = useNavigate();
  const [step, setStep] = useState<Step>(1);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState<PatientForm>({
    fullName: "",
    email: "",
    phone: "",
    status: "ACTIVE",
  });

  // Extract user ID from JWT token
  const getUserIdFromToken = () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return null;

      const decoded: any = jwtDecode(token);
      return decoded.sub || decoded.id || decoded.userId;
    } catch {
      return null;
    }
  };

  const next = () => setStep((s) => (s < 3 ? ((s + 1) as Step) : s));
  const back = () => setStep((s) => (s > 1 ? ((s - 1) as Step) : s));

  const submit = async () => {
    if (!form.fullName.trim() || !form.email.trim()) {
      toast.error("Le nom complet et l'email sont obligatoires");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast.error("Email invalide");
      return;
    }

    const createdById = getUserIdFromToken();
    if (!createdById) {
      toast.error("Utilisateur non authentifié.");
      return;
    }

    setLoading(true);

    try {
      // Split name
      const [firstName, ...rest] = form.fullName.trim().split(" ");
      const lastName = rest.join(" ") || "";

      const payload = {
        firstName,
        lastName,
        email: form.email,
        phone: form.phone || undefined,
        dateOfBirth: form.dateOfBirth || undefined,
        gender: form.gender || undefined,
        address: form.address || undefined,
        condition: form.condition || undefined,
        status: form.status,
        createdById, // required by backend
      };

      await PatientService.create(payload);

      toast.success("Patient créé avec succès !");
<<<<<<< HEAD
      // Rediriger selon le rôle de l'utilisateur
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      if (user.role === "RECEPTIONIST") {
        nav("/reception/patients");
      } else {
        nav("/admin/patients");
      }
=======
      nav("/recep/patients");
>>>>>>> update2
    } catch (err: any) {
      console.error(err);
      toast.error(err.response?.data?.message || "Erreur inconnue");
    } finally {
      setLoading(false);
    }
  };

  const StepIndicator = () => (
    <div className="flex items-center justify-center gap-3 mb-8">
      {[1, 2, 3].map((s) => (
        <div
          key={s}
          className={`h-2 rounded-full transition-all duration-300 ${
            s <= step ? "w-8 bg-green-500" : "w-2 bg-gray-300"
          }`}
        />
      ))}
    </div>
  );

  return (
<<<<<<< HEAD
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col lg:pl-64">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
              <button
                onClick={() => {
                  const user = JSON.parse(localStorage.getItem("user") || "{}");
                  if (step === 1) {
                    nav(user.role === "RECEPTIONIST" ? "/reception/patients" : "/admin/patients");
                  } else {
                    back();
                  }
                }}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
              >
                ← Retour
              </button>
              <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Nouveau patient</h1>
            </div>

            <StepIndicator />
=======
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header
        title="Nouveau patient"
        onBack={() => (step === 1 ? nav("/recep/patients") : back())}
      />

      <div className="max-w-2xl mx-auto p-6 pt-6">
        <StepIndicator />
>>>>>>> update2

        {/* STEP 1 */}
        <Transition show={step === 1} as={Fragment}>
          <div className="space-y-4">
            <label className="text-sm font-medium dark:text-gray-300">
              Nom complet *
            </label>
            <input
              value={form.fullName}
              onChange={(e) =>
                setForm({ ...form, fullName: e.target.value })
              }
              className="w-full rounded-xl px-4 py-3 border dark:bg-gray-800"
              placeholder="Ex : Alice Martin"
            />
            <div className="flex justify-end mt-6">
              <button
                onClick={next}
                disabled={!form.fullName}
                className="px-6 py-2 rounded-xl bg-green-600 text-white"
              >
                Suivant
              </button>
            </div>
          </div>
        </Transition>

        {/* STEP 2 */}
        <Transition show={step === 2} as={Fragment}>
          <div className="space-y-4">
            <label className="text-sm font-medium dark:text-gray-300">
              Email *
            </label>
            <input
              value={form.email}
              type="email"
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              className="w-full rounded-xl px-4 py-3 border dark:bg-gray-800"
            />

            <label className="text-sm font-medium dark:text-gray-300">
              Téléphone
            </label>
            <input
              value={form.phone}
              onChange={(e) =>
                setForm({ ...form, phone: e.target.value })
              }
              className="w-full rounded-xl px-4 py-3 border dark:bg-gray-800"
            />

            <div className="flex justify-between mt-6">
              <button onClick={back} className="px-6 py-2 rounded-xl border">
                Retour
              </button>
              <button
                onClick={next}
                disabled={
                  !form.email ||
                  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
                }
                className="px-6 py-2 rounded-xl bg-green-600 text-white"
              >
                Suivant
              </button>
            </div>
          </div>
        </Transition>

        {/* STEP 3 */}
        <Transition show={step === 3} as={Fragment}>
          <div className="space-y-4">
            <label className="text-sm font-medium dark:text-gray-300">
              Date de naissance
            </label>
            <input
              type="date"
              value={form.dateOfBirth || ""}
              onChange={(e) =>
                setForm({ ...form, dateOfBirth: e.target.value })
              }
              className="w-full rounded-xl px-4 py-3 border dark:bg-gray-800"
            />

            <label className="text-sm font-medium dark:text-gray-300">
              Sexe
            </label>
            <select
              value={form.gender || ""}
              onChange={(e) =>
                setForm({ ...form, gender: e.target.value })
              }
              className="w-full px-4 py-3 border rounded-xl dark:bg-gray-800"
            >
              <option value="">Sélectionner</option>
              <option value="MALE">Homme</option>
              <option value="FEMALE">Femme</option>
              <option value="OTHER">Autre</option>
            </select>

            <label className="text-sm font-medium dark:text-gray-300">
              Adresse
            </label>
            <input
              value={form.address || ""}
              onChange={(e) =>
                setForm({ ...form, address: e.target.value })
              }
              className="w-full rounded-xl px-4 py-3 border dark:bg-gray-800"
            />

            <label className="text-sm font-medium dark:text-gray-300">
              Condition médicale
            </label>
            <input
              value={form.condition || ""}
              onChange={(e) =>
                setForm({ ...form, condition: e.target.value })
              }
              className="w-full rounded-xl px-4 py-3 border dark:bg-gray-800"
            />

            <div className="flex justify-between mt-6">
              <button onClick={back} className="px-6 py-2 rounded-xl border">
                Retour
              </button>
              <button
                onClick={submit}
                disabled={loading}
                className="px-6 py-2 rounded-xl bg-green-600 text-white"
              >
                {loading ? "Création…" : "Créer"}
              </button>
            </div>
          </div>
        </Transition>
<<<<<<< HEAD
          </div>
        </main>
=======
>>>>>>> update2
      </div>
    </div>
  );
}
