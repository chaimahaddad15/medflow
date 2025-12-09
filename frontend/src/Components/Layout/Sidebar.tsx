// src/Components/Sidebar/Sidebar.tsx
import { useNavigate } from 'react-router-dom';
import { FiHome, FiUsers, FiUserPlus, FiClipboard, FiSettings, FiX } from 'react-icons/fi';
import { useUiStore } from '../../store/ui.store';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { MdLocalHospital } from 'react-icons/md';


const navItems = [
  { label: 'Dashboard', icon: FiHome, path: '/admin' },
  { label: 'Doctors', icon: FiUserPlus, path: '/admin/doctors' },
  { label: 'Receptionists', icon: FiUsers, path: '/admin/receptionists' },
  { label: 'Patients', icon: FiClipboard, path: '/admin/patients' },
  { label: 'Settings', icon: FiSettings, path: '/admin/settings' },
];

export default function Sidebar() {
  const nav = useNavigate();
  const { sidebarOpen, setSidebar, dark } = useUiStore();

  // 🔹 Récupérer l'utilisateur depuis localStorage
  const user = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('user') || '{}') : {};
  const role = user?.role || '';

// 🔹 Définir les menus selon rôle
let filteredNavItems = [];

switch (role) {
  case 'SUPERADMIN':
    filteredNavItems = [
<<<<<<< HEAD
      { label: 'Dashboard', icon: FiHome, path: '/admin' },
=======
      { label: 'Dashboard', icon: FiHome, path: '/dashSuperAdmin' },
>>>>>>> update2
      { label: '+Clinics', icon: MdLocalHospital, path: '/admin/clinics' },
    ];
    break;

  case 'ADMIN':
    filteredNavItems = [
<<<<<<< HEAD
      { label: 'Dashboard', icon: FiHome, path: '/admin' },
      { label: 'Doctors', icon: FiUserPlus, path: '/admin/doctors' },
      { label: 'Receptionists', icon: FiUsers, path: '/admin/receptionists' },
      { label: 'Patients', icon: FiClipboard, path: '/admin/patients' },
      { label: 'Settings', icon: FiSettings, path: '/admin/settings' },
=======
      { label: 'Dashboard', icon: FiHome, path: '/dashboardAdmin' },
      { label: 'Doctors', icon: FiUserPlus, path: '/admin/doctors' },
      { label: 'Receptionists', icon: FiUsers, path: '/admin/receptionists' },
      { label: 'Patients', icon: FiClipboard, path: '/admin/allpatients' },
>>>>>>> update2
    ];
    break;

  case 'DOCTOR':
    filteredNavItems = [
<<<<<<< HEAD
      { label: 'Dashboard', icon: FiHome, path: '/doctor' },
=======
      { label: 'Dashboard', icon: FiHome, path: '/dashboardDoctor' },
>>>>>>> update2
      { label: 'My Patients', icon: FiUsers, path: '/doctor/patients' },
    ];
    break;

  case 'RECEPTIONIST':
    filteredNavItems = [
      { label: 'Dashboard', icon: FiHome, path: '/dashboardRecep' },
<<<<<<< HEAD
      { label: 'Patients', icon: FiClipboard, path: '/reception/patients' },
      { label: 'Calendrier', icon: FiClipboard, path: '/reception/appointments' },
=======
      { label: 'Patients', icon: FiClipboard, path: '/recep/patients' },
      { label: 'Appointments', icon: FiClipboard, path: '/recep/appointments' },
>>>>>>> update2
    ];
    break;

  default:
    filteredNavItems = navItems; // fallback
}

  /* ----- contenu du sidebar ----- */
  const content = (
    <div className="flex h-full flex-col bg-white pt-16 px-8 dark:bg-gray-900">
      {/* Logo */}
      <div className="mt-24 mb-16 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500 text-white">
          <FiHome className="h-7 w-7" />
        </div>
        <span className="text-2xl font-bold text-gray-800 dark:text-white">MedFlow</span>
      </div>

      {/* Nav items */}
      <nav className="flex-1 space-y-4">
        {filteredNavItems.map((item) => (
          <button
            key={item.path}
            onClick={() => {
              nav(item.path);
              setSidebar(false);
            }}
            className="flex w-full items-center gap-4 rounded-xl px-4 py-4 text-base font-medium text-gray-700 hover:bg-green-50 hover:text-green-600 dark:text-gray-200 dark:hover:bg-green-900/20"
          >
            <item.icon className="h-6 w-6" />
            {item.label}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="mt-auto mb-12 text-center text-sm text-gray-400">
<<<<<<< HEAD
        © 2025 MedCenter
=======
        © 2025 MedFlow
>>>>>>> update2
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile overlay */}
      <Transition.Root show={sidebarOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50 lg:hidden" onClose={setSidebar}>
          <Transition.Child
            as={Fragment}
            enter="transition-opacity ease-linear duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/20" />
          </Transition.Child>

          <div className="fixed inset-0 flex">
            <Transition.Child
              as={Fragment}
              enter="transition ease-in-out duration-300 transform"
              enterFrom="-translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in-out duration-300 transform"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full"
            >
              <Dialog.Panel className="relative mr-16 flex w-full max-w-xs">
                <Transition.Child
                  as={Fragment}
                  enter="ease-in-out duration-300"
                  enterFrom="opacity-0"
                  enterTo="opacity-100"
                  leave="ease-in-out duration-300"
                  leaveFrom="opacity-100"
                  leaveTo="opacity-0"
                >
                  <div className="absolute left-full top-0 flex w-16 justify-center pt-5">
                    <button
                      type="button"
                      className="-m-2.5 p-2.5 text-gray-700 dark:text-gray-200"
                      onClick={() => setSidebar(false)}
                    >
                      <FiX className="h-6 w-6" />
                    </button>
                  </div>
                </Transition.Child>
                {content}
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition.Root>

      {/* Desktop static sidebar */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0">{content}</div>
    </>
  );
}
