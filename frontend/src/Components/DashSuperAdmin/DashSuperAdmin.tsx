<<<<<<< HEAD
import { useEffect, useState } from 'react';
import Header from '../Layout/Header';
import Sidebar from '../Layout/Sidebar';
import { FiUsers, FiUserCheck, FiUserPlus, FiClipboard } from 'react-icons/fi';
import { Bar } from 'react-chartjs-2';
=======
import { useEffect, useState } from "react";
import Header from "../Layout/Header";
import Sidebar from "../Layout/Sidebar";
import { FiUsers, FiUserCheck, FiUserPlus, FiClipboard } from "react-icons/fi";
import { Bar } from "react-chartjs-2";
>>>>>>> update2
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
<<<<<<< HEAD
} from 'chart.js';
=======
} from "chart.js";

import { getAllUsers } from "../../services/userService";
import PatientService from "../../services/patientService";
>>>>>>> update2

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface Stats {
  totalDoctors: number;
  totalReceptionists: number;
  totalPatients: number;
  totalAdmins: number;
}

<<<<<<< HEAD
=======
// 🔧 Seuil flexible : 1 patient = X mm (ajuste ici)
const PIXEL_PER_PATIENT = 1;

>>>>>>> update2
export default function DashSuperAdmin() {
  const [stats, setStats] = useState<Stats>({
    totalDoctors: 0,
    totalReceptionists: 0,
    totalPatients: 0,
    totalAdmins: 0,
  });

<<<<<<< HEAD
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
        backgroundColor: '#00c853',
=======
  const [monthlyPatients, setMonthlyPatients] = useState<number[]>([]);
  const [monthLabels, setMonthLabels] = useState<string[]>([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const users = await getAllUsers();
        const totalDoctors = users.filter((u) => u.role === "DOCTOR").length;
        const totalReceptionists = users.filter((u) => u.role === "RECEPTIONIST").length;
        const totalAdmins = users.filter((u) => u.role === "ADMIN").length;

        const patients = await PatientService.getAll();

        // 🔢 Group patients by last 6 months
        const monthly = Array(6).fill(0);
        const now = new Date();

        patients.forEach((p: any) => {
          const date = new Date(p.createdAt);
          const monthDiff = (now.getFullYear() - date.getFullYear()) * 12 + now.getMonth() - date.getMonth();
          if (monthDiff >= 0 && monthDiff < 6) {
            monthly[5 - monthDiff] += 1;
          }
        });

        setMonthlyPatients(monthly);

        // 🏷️ Generate month labels (ex: Jan, Feb...)
        const labels = Array.from({ length: 6 }, (_, i) => {
          const d = new Date();
          d.setMonth(d.getMonth() - (5 - i));
          return d.toLocaleString("default", { month: "short" });
        });
        setMonthLabels(labels);

        setStats({
          totalDoctors,
          totalReceptionists,
          totalPatients: patients.length,
          totalAdmins,
        });
      } catch (err) {
        console.error("Error fetching dashboard stats:", err);
      }
    };

    fetchStats();
  }, []);

  const cardData = [
    { label: "Doctors", value: stats.totalDoctors, icon: FiUserPlus, color: "bg-green-500" },
    { label: "Receptionists", value: stats.totalReceptionists, icon: FiUsers, color: "bg-blue-500" },
    { label: "Patients", value: stats.totalPatients, icon: FiClipboard, color: "bg-purple-500" },
    { label: "Admins", value: stats.totalAdmins, icon: FiUserCheck, color: "bg-orange-500" },
  ];

  const barData = {
    labels: monthLabels,
    datasets: [
      {
        label: `New Patients (1 = ${PIXEL_PER_PATIENT}mm)`,
        data: monthlyPatients.map((val) => val * PIXEL_PER_PATIENT), // échelle visuelle
        backgroundColor: "#00c853",
>>>>>>> update2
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
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Super Admin Dashboard</h1>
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
<<<<<<< HEAD
          <div className="rounded-xl bg-white p-6 shadow dark:bg-gray-800">
            <h2 className="mb-4 text-lg font-semibold text-gray-800 dark:text-white">
              Monthly new patients
            </h2>
            <Bar data={barData} options={{ responsive: true, maintainAspectRatio: false }} />
=======
          <div className="rounded-xl bg-white p-6 shadow dark:bg-gray-800 h-96">
            <h2 className="mb-4 text-lg font-semibold text-gray-800 dark:text-white">
              Monthly new patients
            </h2>
            <Bar
              data={barData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  y: {
                    beginAtZero: true,
                    ticks: {
                      callback: function (value) {
                        return `${(value as number) / PIXEL_PER_PATIENT}`; // affiche la vraie valeur
                      },
                    },
                  },
                },
              }}
            />
>>>>>>> update2
          </div>
        </main>
      </div>
    </div>
  );
}