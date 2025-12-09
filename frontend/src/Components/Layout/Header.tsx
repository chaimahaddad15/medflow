import { Fragment } from "react";
import { Menu, Transition } from "@headlessui/react";
import {
  FiMenu,
  FiBell,
  FiSun,
  FiMoon,
  FiChevronDown,
} from "react-icons/fi";
import { useUiStore } from "../../store/ui.store";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const { toggleSidebar, dark, toggleDark } = useUiStore();
  const nav = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    nav("/login");
  };

  return (
    <header className="sticky top-0 z-40 flex h-20 items-center justify-between bg-white/80 px-6 shadow-sm backdrop-blur dark:bg-gray-900/80">
      {/* Hamburger (mobile) */}
      <button
        className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 lg:hidden"
        onClick={toggleSidebar}
      >
        <FiMenu className="h-6 w-6" />
      </button>

      {/* Search */}
      <div className="hidden flex-1 max-w-md md:block">
        <input
          type="text"
          placeholder="Search anything..."
          className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 dark:border-gray-700 dark:bg-gray-800"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Dark mode */}
        <button
          onClick={toggleDark}
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          {dark ? <FiSun className="h-5 w-5" /> : <FiMoon className="h-5 w-5" />}
        </button>

        {/* Notifications */}
        <button className="relative rounded-lg p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800">
          <FiBell className="h-5 w-5" />
          <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-green-500" />
        </button>

        {/* Profile Dropdown */}
        <Menu as="div" className="relative">
          <Menu.Button className="flex items-center gap-2 rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800">
            <img
              src={`https://i.pravatar.cc/150?u=admin`}
              alt="avatar"
              className="h-9 w-9 rounded-full object-cover"
            />
            <FiChevronDown className="h-4 w-4 text-gray-500" />
          </Menu.Button>

          <Transition
            as={Fragment}
            enter="transition ease-out duration-100"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
          >
            <Menu.Items className="absolute right-0 mt-2 w-40 origin-top-right rounded-md bg-white p-2 shadow-lg ring-1 ring-black/5 dark:bg-gray-800">
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={() => nav("/profile")}
                    className={`${
                      active ? "bg-green-50 dark:bg-green-900/20" : ""
                    } block w-full rounded px-3 py-2 text-left text-sm text-gray-700 dark:text-gray-200`}
                  >
                    Profile
                  </button>
                )}
              </Menu.Item>

              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={logout}
                    className={`${
                      active ? "bg-green-50 dark:bg-green-900/20" : ""
                    } block w-full rounded px-3 py-2 text-left text-sm text-gray-700 dark:text-gray-200`}
                  >
                    Logout
                  </button>
                )}
              </Menu.Item>
            </Menu.Items>
          </Transition>
        </Menu>
      </div>
    </header>
  );
}
