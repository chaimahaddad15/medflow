import { useEffect, useState } from "react";
import Header from "../Layout/Header";
import Sidebar from "../Layout/Sidebar";
import { FiUserPlus, FiClipboard } from "react-icons/fi";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { getUsersByAddedBy, getAllUsers } from "../../services/userService";
import PatientService from "../../services/patientService";
import { jwtDecode } from "jwt-decode";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);
const PIXEL_PER_PATIENT = 1;

/* ---------- tiny cache – outside component ---------- */
let cachedUser: { id: string; addedBy: string; role: string } | null = null;

/* ---------- helper ---------- */
export const getUserFromToken = async () => {
  if (cachedUser) return cachedUser;

  let token: string | null;
  let decoded: any;
  try {
    token = localStorage.getItem("token");
    if (!token) return null;
    decoded = jwtDecode(token);
  } catch (e) {
    console.error("[getUserFromToken] ❌ jwtDecode crashed:", e);
    return null;
  }

  const myId = decoded.sub || decoded.id || decoded.userId;
  const role = decoded.role;

  let allUsers: any[] = [];
  try {
    allUsers = await getAllUsers();
  } catch (e) {
    console.error("[getUserFromToken] ❌ could not fetch users:", e);
    return null;
  }

  const me = allUsers.find((u) => u.id === myId);
  if (!me) {
    console.error("[getUserFromToken] ❌ current user not found in list");
    return null;
  }

  cachedUser = { id: myId, addedBy: me.addedBy ?? myId, role };
  console.log("[getUserFromToken] ✓ cached user:", cachedUser);
  return cachedUser;
};

/* ---------- component ---------- */
export default function DashboardRecep() {
  const [stats, setStats] = useState({ totalDoctors: 0, totalPatients: 0 });
  const [monthlyPatients, setMonthlyPatients] = useState<number[]>([]);
  const [monthLabels, setMonthLabels] = useState<string[]>([]);

  useEffect(() => {
    (async () => {
      const me = await getUserFromToken();
      if (!me) return;

      try {
        /* 1. doctors under same clinic */
        const clinicId = me.addedBy || me.id;
        const clinicUsers = await getUsersByAddedBy(clinicId);
        const totalDoctors = clinicUsers.filter((u) => u.role === "DOCTOR").length;

        /* 2. my patients */
        const myPatients = await PatientService.getByAddedBy(me.id);
        const totalPatients = myPatients.length;

        /* 3. 6-month histogram */
        const monthly = Array(6).fill(0);
        const now = new Date();
        myPatients.forEach((p: any) => {
          const monthDiff =
            (now.getFullYear() - new Date(p.createdAt).getFullYear()) * 12 +
            now.getMonth() -
            new Date(p.createdAt).getMonth();
          if (monthDiff >= 0 && monthDiff < 6) monthly[5 - monthDiff] += 1;
        });

        const labels = Array.from({ length: 6 }, (_, i) => {
          const d = new Date();
          d.setMonth(d.getMonth() - (5 - i));
          return d.toLocaleString("default", { month: "short" });
        });

        setMonthLabels(labels);
        setStats({ totalDoctors, totalPatients });
        setMonthlyPatients(monthly);
      } catch (err) {
        console.error("[DashboardRecep] ❌ fetch crashed:", err);
      }
    })();
  }, []);

  /* --------------------  UI  -------------------- */
  const cardData = [
    { label: "Doctors", value: stats.totalDoctors, icon: FiUserPlus, color: "bg-green-500" },
    { label: "Patients", value: stats.totalPatients, icon: FiClipboard, color: "bg-purple-500" },
  ];

  const barData = {
    labels: monthLabels,
    datasets: [
      {
        label: `New Patients (1 = ${PIXEL_PER_PATIENT}mm)`,
        data: monthlyPatients.map((v) => v * PIXEL_PER_PATIENT),
        backgroundColor: "#00c853",
      },
    ],
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col lg:pl-64">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Clinic Dashboard</h1>

          {/* Stats cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {cardData.map((c) => (
              <div
                key={c.label}
                className="flex items-center gap-4 rounded-xl bg-white p-5 shadow dark:bg-gray-800 w-full"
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
                      callback: (v) => `${(v as number) / PIXEL_PER_PATIENT}`,
                    },
                  },
                },
              }}
            />
          </div>
        </main>
      </div>
    </div>
  );
}