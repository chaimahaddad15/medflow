import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import Header from '../Layout/Header';
import Sidebar from '../Layout/Sidebar';
import AppointmentService, { CreateAppointmentPayload } from '../../services/appointmentService';
import PatientService from '../../services/patient.service';
import axios from '../../services/axios';

interface Doctor {
  id: string;
  firstName: string;
  lastName: string;
  email?: string;
}

interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  email?: string;
  patientId: string;
}

/*** 🔥 Fonction qui convertit HH:mm → AM/PM ***/
function convertToAmPm(time: string) {
  const [hours, minutes] = time.split(':');
  let h = parseInt(hours);
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h.toString().padStart(2, '0')}:${minutes} ${ampm}`;
}

export default function AddAppointment() {
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);

  const [form, setForm] = useState<CreateAppointmentPayload>({
    patientId: '',
    doctorId: '',
    date: '',
    time: '',
    type: 'IN_PERSON',
    reason: '',
    duration: 45,
  });

  // Charger les docteurs et patients
  useEffect(() => {
    const fetchData = async () => {
      try {
        const usersRes = await axios.get('/api/users');
        const allUsers = usersRes.data || [];

        const doctorsList = allUsers
          .filter((u: any) => u.role === 'DOCTOR')
          .map((u: any) => ({
            id: u.id,
            firstName: u.firstName || '',
            lastName: u.lastName || '',
            email: u.email,
          }));

        setDoctors(doctorsList);

        const patientsRes = await PatientService.getAll();
        setPatients(patientsRes.data || []);
      } catch (error) {
        toast.error('Erreur lors du chargement des données');
      } finally {
        setLoadingData(false);
      }
    };

    fetchData();
  }, []);

  // Charger créneaux disponibles
  useEffect(() => {
    if (form.doctorId && form.date) {
      const fetchSlots = async () => {
        try {
          const slots = await AppointmentService.getAvailableSlots(form.doctorId, form.date);
          setAvailableSlots(slots.data || []);
        } catch {
          setAvailableSlots([]);
        }
      };
      fetchSlots();
    } else {
      setAvailableSlots([]);
    }
  }, [form.doctorId, form.date]);

  /*** 🟢 FIX : utiliser payload avec heure convertie ***/
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.patientId || !form.doctorId || !form.date || !form.time) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }

    setLoading(true);

    // 🔥 Conversion de l’heure AVANT l'envoi
    const payload: CreateAppointmentPayload = {
      ...form,
      time: convertToAmPm(form.time),
    };

    try {
      await AppointmentService.create(payload);  // ⬅️ utilisons payload !
      toast.success('Rendez-vous créé avec succès !');
      nav('/reception/appointments');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erreur lors de la création du rendez-vous');
    } finally {
      setLoading(false);
    }
  };

  if (loadingData) {
    return <div>Chargement...</div>;
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col lg:pl-64">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Nouveau rendez-vous</h1>

            <form onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
              
              {/* Patient */}
              <div>
                <label>Patient *</label>
                <select
                  value={form.patientId}
                  onChange={(e) => setForm({ ...form, patientId: e.target.value })}
                  className="w-full rounded-xl px-4 py-3 border dark:bg-gray-700 dark:border-gray-600"
                  required
                >
                  <option value="">Sélectionner un patient</option>
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.firstName} {p.lastName} ({p.patientId})
                    </option>
                  ))}
                </select>
              </div>

              {/* Docteur */}
              <div>
                <label>Docteur *</label>
                <select
                  value={form.doctorId}
                  onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
                  className="w-full rounded-xl px-4 py-3 border dark:bg-gray-700 dark:border-gray-600"
                  required
                >
                  <option value="">Sélectionner un docteur</option>
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      Dr {d.firstName} {d.lastName}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date */}
              <div>
                <label>Date *</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full rounded-xl px-4 py-3 border dark:bg-gray-700 dark:border-gray-600"
                  required
                />
              </div>

              {/* Heure */}
              <div>
                <label>Heure *</label>

                {availableSlots.length > 0 ? (
                  <select
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full rounded-xl px-4 py-3 border dark:bg-gray-700 dark:border-gray-600"
                    required
                  >
                    <option value="">Sélectionner une heure</option>
                    {availableSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="time"
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full rounded-xl px-4 py-3 border dark:bg-gray-700 dark:border-gray-600"
                    required
                  />
                )}

                {form.doctorId && form.date && availableSlots.length === 0 && (
                  <p className="mt-2 text-sm text-gray-500">Aucun créneau disponible pour cette date</p>
                )}
              </div>

              {/* Type */}
              <div>
                <label>Type de consultation</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value as 'IN_PERSON' | 'VIDEO_CONSULT' })}
                  className="w-full rounded-xl px-4 py-3 border dark:bg-gray-700 dark:border-gray-600"
                >
                  <option value="IN_PERSON">En personne</option>
                  <option value="VIDEO_CONSULT">Consultation vidéo</option>
                </select>
              </div>

              {/* Durée */}
              <div>
                <label>Durée (minutes)</label>
                <input
                  type="number"
                  value={form.duration}
                  onChange={(e) => setForm({ ...form, duration: parseInt(e.target.value) || 45 })}
                  min={15}
                  max={120}
                  step={15}
                  className="w-full rounded-xl px-4 py-3 border dark:bg-gray-700 dark:border-gray-600"
                />
              </div>

              {/* Raison */}
              <div>
                <label>Raison de la consultation</label>
                <textarea
                  value={form.reason || ''}
                  onChange={(e) => setForm({ ...form, reason: e.target.value })}
                  rows={3}
                  className="w-full rounded-xl px-4 py-3 border dark:bg-gray-700 dark:border-gray-600"
                />
              </div>

              <div className="flex justify-end gap-4 pt-4">
                <button type="button" onClick={() => nav('/reception/appointments')} className="px-6 py-2 rounded-xl border">
                  Annuler
                </button>

                <button type="submit" disabled={loading} className="px-6 py-2 rounded-xl bg-green-600 text-white">
                  {loading ? 'Création...' : 'Créer le rendez-vous'}
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
