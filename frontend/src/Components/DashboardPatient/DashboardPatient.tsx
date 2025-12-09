import { useEffect, useState } from 'react';
<<<<<<< HEAD
import { toast } from 'react-hot-toast';
import Header from '../Layout/Header';
import Sidebar from '../Layout/Sidebar';
import { FiCalendar, FiFileText, FiUser } from 'react-icons/fi';
=======
import Header from '../Layout/Header';
import Sidebar from '../Layout/Sidebar';
import { FiUsers, FiUserCheck, FiUserPlus, FiClipboard } from 'react-icons/fi';
>>>>>>> update2
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
<<<<<<< HEAD
import StatsService, { DashboardStats } from '../../services/statsService';
import AppointmentService from '../../services/appointmentService';
import axios from '../../services/axios';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function DashboardPatient() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [myAppointments, setMyAppointments] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Récupérer les stats générales
        const statsData = await StatsService.getDashboardStats();
        setStats(statsData);

        // Récupérer les rendez-vous du patient connecté
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        if (user.id) {
          try {
            const appointmentsRes = await AppointmentService.getAll(undefined, undefined, user.id);
            setMyAppointments(appointmentsRes.data || []);
          } catch (err) {
            console.error('Error loading appointments:', err);
          }
        }
      } catch (error: any) {
        console.error('Error loading stats:', error);
        toast.error('Erreur lors du chargement des statistiques');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading || !stats) {
    return (
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
        <Sidebar />
        <div className="flex-1 flex flex-col lg:pl-64">
          <Header />
          <main className="flex-1 overflow-y-auto p-6">
            <div className="flex items-center justify-center h-64">
              <div className="text-gray-500">Chargement...</div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  const upcomingAppointments = myAppointments.filter(
    (apt) => new Date(apt.date) >= new Date() && apt.status !== 'CANCELLED' && apt.status !== 'COMPLETED'
  );

  const cardData = [
    { label: 'Mes Rendez-vous', value: myAppointments.length, icon: FiCalendar, color: 'bg-green-500' },
    { label: 'À venir', value: upcomingAppointments.length, icon: FiCalendar, color: 'bg-blue-500' },
    { label: 'Total Patients', value: stats.patients.total, icon: FiUser, color: 'bg-purple-500' },
    { label: 'Rendez-vous totaux', value: stats.appointments.total, icon: FiFileText, color: 'bg-orange-500' },
  ];

  const barData = {
    labels: stats.monthlyPatients.map((m) => m.month),
    datasets: [
      {
        label: 'Nouveaux patients',
        data: stats.monthlyPatients.map((m) => m.count),
=======

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface Stats {
  totalDoctors: number;
  totalReceptionists: number;
  totalPatients: number;
  totalAdmins: number;
}

export default function DashboardPatient() {
  const [stats, setStats] = useState<Stats>({
    totalDoctors: 0,
    totalReceptionists: 0,
    totalPatients: 0,
    totalAdmins: 0,
  });

  useEffect(() => {
    // TODO: call your /auth/stats?tenantId=xxx endpoint
    setTimeout(() => {
      setStats({
        totalDoctors: 12,
        totalReceptionists: 8,
        totalPatients: 214,
        totalAdmins: 3,
      });
    }, 300);
  }, []);

  const cardData = [
    { label: 'Doctors', value: stats.totalDoctors, icon: FiUserPlus, color: 'bg-green-500' },
    { label: 'Receptionists', value: stats.totalReceptionists, icon: FiUsers, color: 'bg-blue-500' },
    { label: 'Patients', value: stats.totalPatients, icon: FiClipboard, color: 'bg-purple-500' },
    { label: 'Admins', value: stats.totalAdmins, icon: FiUserCheck, color: 'bg-orange-500' },
  ];

  const barData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'New Patients',
        data: [30, 45, 37, 60, 52, 68],
>>>>>>> update2
        backgroundColor: '#00c853',
      },
    ],
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col lg:pl-64">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
<<<<<<< HEAD
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Dashboard Patient</h1>
=======
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Admin Dashboard</h1>
>>>>>>> update2

          {/* Stats cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {cardData.map((c) => (
              <div
                key={c.label}
                className="flex items-center gap-4 rounded-xl bg-white p-5 shadow dark:bg-gray-800"
              >
                <div className={`${c.color} text-white rounded-lg p-3`}>
                  <c.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{c.label}</p>
                  <p className="text-2xl font-bold text-gray-800 dark:text-white">{c.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="rounded-xl bg-white p-6 shadow dark:bg-gray-800">
            <h2 className="mb-4 text-lg font-semibold text-gray-800 dark:text-white">
<<<<<<< HEAD
              Nouveaux patients par mois
=======
              Monthly new patients
>>>>>>> update2
            </h2>
            <Bar data={barData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </main>
      </div>
    </div>
  );
}