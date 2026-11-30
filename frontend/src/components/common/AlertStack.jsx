import { useEffect } from "react";
import { useAlert } from "../../context/AlertContext";
import {
  XMarkIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  ExclamationCircleIcon,
} from "@heroicons/react/24/outline";
import { Transition } from "@headlessui/react";

const AlertStack = () => {
  const { alerts, removeAlert } = useAlert();

  // Close alert when ESC key is pressed
  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === "Escape" && alerts.length > 0) {
        removeAlert(alerts[alerts.length - 1].id);
      }
    };

    document.addEventListener("keydown", handleEscKey);
    return () => {
      document.removeEventListener("keydown", handleEscKey);
    };
  }, [alerts, removeAlert]);

  if (alerts.length === 0) return null;

  return (
    <div className="fixed inset-0 flex items-end px-4 py-6 pointer-events-none sm:p-6 z-50">
      <div className="w-full flex flex-col items-center space-y-4 sm:items-end">
        {alerts.map((alert) => (
          <AlertItem
            key={alert.id}
            alert={alert}
            onClose={() => removeAlert(alert.id)}
          />
        ))}
      </div>
    </div>
  );
};

const AlertItem = ({ alert, onClose }) => {
  const { id, message, type } = alert;

  const alertConfig = {
    success: {
      icon: CheckCircleIcon,
      bgColor: "bg-green-50",
      textColor: "text-green-800",
      borderColor: "border-green-400",
      iconColor: "text-green-400",
    },
    warning: {
      icon: ExclamationTriangleIcon, // Changed from ExclamationIcon
      bgColor: "bg-yellow-50",
      textColor: "text-yellow-800",
      borderColor: "border-yellow-400",
      iconColor: "text-yellow-400",
    },
    error: {
      icon: ExclamationCircleIcon,
      bgColor: "bg-red-50",
      textColor: "text-red-800",
      borderColor: "border-red-400",
      iconColor: "text-red-400",
    },
    info: {
      icon: InformationCircleIcon,
      bgColor: "bg-blue-50",
      textColor: "text-blue-800",
      borderColor: "border-blue-400",
      iconColor: "text-blue-400",
    },
  };

  const config = alertConfig[type] || alertConfig.info;
  const Icon = config.icon;

  return (
    <Transition
      show={true}
      enter="transform ease-out duration-300 transition"
      enterFrom="translate-y-2 opacity-0 sm:translate-y-0 sm:translate-x-2"
      enterTo="translate-y-0 opacity-100 sm:translate-x-0"
      leave="transition ease-in duration-100"
      leaveFrom="opacity-100"
      leaveTo="opacity-0"
      className="max-w-sm w-full pointer-events-auto"
    >
      <div
        className={`overflow-hidden rounded-lg shadow-lg border ${config.borderColor}`}
      >
        <div className={`p-4 ${config.bgColor}`}>
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <Icon
                className={`h-5 w-5 ${config.iconColor}`}
                aria-hidden="true"
              />
            </div>
            <div className="ml-3 w-0 flex-1 pt-0.5">
              <p className={`text-sm font-medium ${config.textColor}`}>
                {message}
              </p>
            </div>
            <div className="ml-4 flex-shrink-0 flex">
              <button
                className={`inline-flex ${config.textColor} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500`}
                onClick={onClose}
              >
                <span className="sr-only">Fermer</span>
                <XMarkIcon className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  );
};

export default AlertStack;
