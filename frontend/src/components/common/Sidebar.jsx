import { Fragment, useContext, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import {
  XMarkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import { Link, useLocation } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import {
  HomeIcon,
  UsersIcon,
  MapIcon,
  MapPinIcon,
  ChartBarIcon,
  DocumentChartBarIcon,
  MagnifyingGlassCircleIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/outline";
import { CalendarIcon } from "@heroicons/react/24/solid";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

const Sidebar = ({ open, setOpen, collapsed, setCollapsed }) => {
  const location = useLocation();
  const { isAdmin, isManager, isSupervisor } = useContext(AuthContext);

  // Define navigation items with role-based visibility
  const navigation = [
    {
      name: "Tableau de bord",
      href: "/dashboard",
      icon: HomeIcon,
      current: location.pathname === "/dashboard",
      visible: true, // Visible to all roles
    },
    {
      name: "Planification",
      href: "/planning",
      icon: CalendarIcon,
      current: location.pathname === "/planning",
      visible: isAdmin() || isManager(), 
    },
    {
      name: "Commerciaux",
      href: "/cvi",
      icon: UsersIcon,
      current: location.pathname.startsWith("/cvi"),
      visible: isAdmin() || isManager(), 
    },
    {
      name: "Carte en temps réel",
      href: "/map",
      icon: MapIcon,
      current: location.pathname === "/map",
      visible: true, // Visible to all roles
    },
    {
      name: "Points de vente",
      href: "/sales-points",
      icon: MapPinIcon,
      current: location.pathname.startsWith("/sales-points"),
      visible: true, // Visible to all roles
    },
    {
      name: "Zones",
      href: "/zones",
      icon: ChartBarIcon,
      current: location.pathname.startsWith("/zones"),
      visible: isAdmin() || isManager(), // Only admin and manager
    },
    {
      name: "Rapports",
      href: "/reports",
      icon: DocumentChartBarIcon,
      current: location.pathname.startsWith("/reports"),
      visible: isAdmin() || isManager(), // Only admin and manager
    },
    {
      name: "Prospection",
      href: "/prospection",
      icon: MagnifyingGlassCircleIcon,
      current: location.pathname.startsWith("/prospection"),
      visible: true, // Visible to all roles
    },
    {
      name: "Paramètres",
      href: "/settings",
      icon: Cog6ToothIcon,
      current: location.pathname.startsWith("/settings"),
      visible: isAdmin(), // Only admin
    },
  ];

  // Filter navigation items based on user role
  const filteredNavigation = navigation.filter((item) => item.visible);

  return (
    <>
      {/* Mobile sidebar */}
      <Transition.Root show={open} as={Fragment}>
        <Dialog
          as="div"
          className="fixed inset-0 z-50 flex md:hidden"
          onClose={setOpen}
        >
          <Transition.Child
            as={Fragment}
            enter="transition-opacity ease-linear duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Dialog.Overlay className="fixed inset-0 bg-gray-600 bg-opacity-75" />
          </Transition.Child>
          <Transition.Child
            as={Fragment}
            enter="transition ease-in-out duration-300 transform"
            enterFrom="-translate-x-full"
            enterTo="translate-x-0"
            leave="transition ease-in-out duration-300 transform"
            leaveFrom="translate-x-0"
            leaveTo="-translate-x-full"
          >
            <div className="relative flex flex-col flex-1 w-full max-w-xs pt-5 pb-4 bg-white">
              <Transition.Child
                as={Fragment}
                enter="ease-in-out duration-300"
                enterFrom="opacity-0"
                enterTo="opacity-100"
                leave="ease-in-out duration-300"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
              >
                <div className="absolute top-0 right-0 pt-2 -mr-12">
                  <button
                    type="button"
                    className="flex items-center justify-center w-10 h-10 ml-1 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                    onClick={() => setOpen(false)}
                  >
                    <span className="sr-only">Close sidebar</span>
                    <XMarkIcon
                      className="w-6 h-6 text-white"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </Transition.Child>
              <div className="flex items-center flex-shrink-0 px-4">
                <img
                  className="w-auto h-8"
                  src="/ATM_Mobilis.svg.png"
                  alt="ATM Mobilis"
                />
                {/* <span className="ml-2 text-xl font-semibold text-green-600">
                  Mobilis
                </span> */}
              </div>
              <div className="flex-1 h-0 mt-5 overflow-y-auto">
                <nav className="px-2 space-y-1">
                  {filteredNavigation.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={classNames(
                        item.current
                          ? "bg-gray-100 text-gray-900"
                          : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                        "group flex items-center px-2 py-2 text-base font-medium rounded-md"
                      )}
                      onClick={() => setOpen(false)}
                    >
                      <item.icon
                        className={classNames(
                          item.current
                            ? "text-green-500"
                            : "text-gray-400 group-hover:text-gray-500",
                          "mr-4 flex-shrink-0 h-6 w-6"
                        )}
                        aria-hidden="true"
                      />
                      {item.name}
                    </Link>
                  ))}
                </nav>
              </div>
            </div>
          </Transition.Child>
          <div className="flex-shrink-0 w-14" aria-hidden="true">
            {/* Dummy element to force sidebar to shrink to fit close icon */}
          </div>
        </Dialog>
      </Transition.Root>

      {/* Desktop sidebar */}
      <div
        className={classNames(
          "hidden md:flex md:flex-col md:fixed md:inset-y-0 z-30 transition-all duration-300 ease-in-out",
          collapsed ? "md:w-16" : "md:w-64"
        )}
      >
        <div className="flex flex-col flex-grow pt-5 overflow-y-auto bg-white border-r border-gray-200">
          <div
            className={classNames(
              "flex items-center flex-shrink-0 px-4",
              collapsed ? "justify-center" : ""
            )}
          >
            <img
              className="w-auto h-8"
              src="/ATM_Mobilis.svg.png"
              alt="ATM Mobilis"
            />
            {!collapsed && (
              <span className="ml-2 text-xl font-semibold text-green-600">
                Mobilis
              </span>
            )}
          </div>

          <div className="flex flex-col flex-grow mt-5">
            <nav className="flex-1 px-2 pb-4 space-y-1">
              {filteredNavigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={classNames(
                    item.current
                      ? "bg-gray-100 text-gray-900"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                    "group flex items-center px-2 py-2 text-sm font-medium rounded-md",
                    collapsed ? "justify-center" : ""
                  )}
                  title={collapsed ? item.name : ""}
                >
                  <item.icon
                    className={classNames(
                      item.current
                        ? "text-green-500"
                        : "text-gray-400 group-hover:text-gray-500",
                      "flex-shrink-0 h-6 w-6",
                      collapsed ? "" : "mr-3"
                    )}
                    aria-hidden="true"
                  />
                  {!collapsed && <span>{item.name}</span>}
                </Link>
              ))}
            </nav>
          </div>

          {/* Collapse button */}
          <div className="flex-shrink-0 p-2 border-t border-gray-200">
            <button
              onClick={() => setCollapsed(!collapsed)}
              className={classNames(
                "w-full flex items-center p-2 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-50 hover:text-gray-900",
                collapsed ? "justify-center" : ""
              )}
            >
              {collapsed ? (
                <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
              ) : (
                <>
                  <ChevronLeftIcon
                    className="h-5 w-5 mr-2"
                    aria-hidden="true"
                  />
                  <span>Réduire</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
