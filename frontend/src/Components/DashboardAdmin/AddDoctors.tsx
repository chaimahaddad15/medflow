// src/Components/Admin/AddDoctors.tsx

import { useState, useEffect, Fragment } from "react";
import { useNavigate } from "react-router-dom";
import { Transition } from "@headlessui/react";
import { FiUpload, FiCheck } from "react-icons/fi";
import { toast } from "react-hot-toast";
import { jwtDecode } from "jwt-decode";

import RegisterService from "../../services/RegisterService";
import Header from "../Layout/Header";

type Step = 1 | 2 | 3;

interface DoctorForm {
  adminName: string;
  email: string;
  phone?: string;
  isActive: boolean;
  logo?: File;
  role: "DOCTOR";
}

interface DecodedToken {
  sub: string;     // user id
  email: string;
  role: string;
}

export default function AddDoctors() {
  const nav = useNavigate();
  const [step, setStep] = useState<Step>(1);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const [form, setForm] = useState<DoctorForm>({
    adminName: "",
    email: "",
    phone: "",
    isActive: true,
    role: "DOCTOR",
  });

  /* ---------------- IMAGE PREVIEW CLEANUP ---------------- */
  useEffect(() => {
    return () => preview && URL.revokeObjectURL(preview);
  }, [preview]);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setForm({ ...form, logo: file });
    setPreview(URL.createObjectURL(file));
  };

  const next = () => setStep((s) => (s < 3 ? ((s + 1) as Step) : s));
  const back = () => setStep((s) => (s > 1 ? ((s - 1) as Step) : s));

  /* -------------------- SUBMIT ---------------------- */
  const submit = async () => {
    if (!form.adminName || !form.email) {
      toast.error("Nom du médecin et email sont obligatoires");
      return;
    }

    // Get logged user
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Utilisateur non authentifié");
      return;
    }

    const decoded = jwtDecode<DecodedToken>(token);
    const addedBy = decoded.sub; // The ID of the admin creating this doctor

    setLoading(true);

    try {
      const [firstName, ...rest] = form.adminName.split(" ");
      const lastName = rest.join(" ");
      const username = form.email.split("@")[0];

      const payload = {
        username,
        password: "Temp1234@",    // default password
        email: form.email,
        firstName,
        lastName,
        role: form.role,
        addedBy,                  // ➤ IMPORTANT: the admin who added this doctor
      };

      const createdDoctor = await RegisterService.registerAdmin(payload);

      localStorage.setItem("last_created_doctor", JSON.stringify(createdDoctor));
      toast.success("Médecin créé avec succès !");
      nav("/admin/doctors");
    } catch (err: any) {
      toast.error(err.message || "Erreur inconnue.");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- STEP INDICATOR ------------------ */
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

  /* -------------------- RENDER ---------------------- */
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header
        title="Nouveau médecin"
        onBack={() => (step === 1 ? nav("/admin/doctors") : back())}
      />

      <div className="max-w-2xl mx-auto p-6 pt-6">
        <StepIndicator />

        {/* STEP 1: Name */}
        <Transition show={step === 1} as={Fragment}>
          <div className="space-y-4">
            <label className="text-sm font-medium dark:text-gray-300">
              Nom complet du médecin *
            </label>
            <input
              value={form.adminName}
              onChange={(e) => setForm({ ...form, adminName: e.target.value })}
              className="w-full rounded-xl px-4 py-3 border dark:bg-gray-800"
              placeholder="Ex : Alice Martin"
            />
            <div className="flex justify-end mt-6">
              <button
                onClick={next}
                disabled={!form.adminName}
                className="px-6 py-2 rounded-xl bg-green-600 text-white"
              >
                Suivant
              </button>
            </div>
          </div>
        </Transition>

        {/* STEP 2: Email + Phone */}
        <Transition show={step === 2} as={Fragment}>
          <div className="space-y-4">
            <label className="text-sm font-medium dark:text-gray-300">Email *</label>
            <input
              value={form.email}
              type="email"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl px-4 py-3 border dark:bg-gray-800"
            />

            <label className="text-sm font-medium dark:text-gray-300">Téléphone</label>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-xl px-4 py-3 border dark:bg-gray-800"
            />

            <div className="flex justify-between mt-6">
              <button onClick={back} className="px-6 py-2 rounded-xl border">
                Retour
              </button>
              <button
                onClick={next}
                disabled={!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)}
                className="px-6 py-2 rounded-xl bg-green-600 text-white"
              >
                Suivant
              </button>
            </div>
          </div>
        </Transition>

        {/* STEP 3: Logo */}
        <Transition show={step === 3} as={Fragment}>
          <div className="space-y-4">
            <label className="text-sm font-medium dark:text-gray-300">Photo / Logo (optionnel)</label>
            <div className="flex items-center gap-6">
              <label className="cursor-pointer flex items-center justify-center w-32 h-32 rounded-xl border-2 border-dashed">
                {preview ? (
                  <img src={preview} className="w-full h-full object-cover rounded-xl" />
                ) : (
                  <FiUpload className="text-gray-400 text-2xl" />
                )}
                <input hidden type="file" accept="image/*" onChange={handleFile} />
              </label>
              <span className="text-gray-400">Cliquez pour uploader</span>
            </div>

            <div className="flex justify-between mt-6">
              <button onClick={back} className="px-6 py-2 border rounded-xl">
                Retour
              </button>
              <button
                onClick={submit}
                disabled={loading}
                className="px-6 py-2 rounded-xl bg-green-600 text-white inline-flex items-center gap-2"
              >
                {loading ? "Création…" : (
                  <>
                    <FiCheck />Créer
                  </>
                )}
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  );
}
