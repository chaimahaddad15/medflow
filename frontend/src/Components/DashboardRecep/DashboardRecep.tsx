import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import Header from '../Layout/Header';
import Sidebar from '../Layout/Sidebar';
import { FiUsers, FiUserCheck, FiUserPlus, FiClipboard, FiCalendar } from 'react-icons/fi';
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
import StatsService, { DashboardStats } from '../../services/statsService';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function DashboardRecep() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await StatsService.getDashboardStats();
        setStats(data);
      } catch (error: any) {
        console.error('Error loading stats:', error);
        toast.error('Erreur lors du chargement des statistiques');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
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

  const cardData = [
    { label: 'Docteurs', value: stats.users.totalDoctors, icon: FiUserPlus, color: 'bg-green-500' },
    { label: 'Réceptionnistes', value: stats.users.totalReceptionists, icon: FiUsers, color: 'bg-blue-500' },
    { label: 'Patients', value: stats.patients.total, icon: FiClipboard, color: 'bg-purple-500' },
    { label: 'Rendez-vous', value: stats.appointments.total, icon: FiCalendar, color: 'bg-orange-500' },
  ];

  const barData = {
    labels: stats.monthlyPatients.map((m) => m.month),
    datasets: [
      {
        label: 'Nouveaux patients',
        data: stats.monthlyPatients.map((m) => m.count),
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
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Dashboard Réceptionniste</h1>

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
              Nouveaux patients par mois
            </h2>
            <Bar data={barData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </main>
      </div>
    </div>
  );
}