import {
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  ExclamationCircleIcon,
} from '@heroicons/react/24/solid';

/**
 * StatusBadge Component - Displays a status indicator with an icon and label
 * 
 * @param {string} status - The status to display ('active', 'inactive', 'break', 'warning', etc.)
 * @param {string} size - Size of the badge ('sm', 'md', 'lg')
 * @param {boolean} withIcon - Whether to display the status icon
 * @param {object} customProps - Additional props to pass to the component
 * @returns {JSX.Element} Status badge component
 */
const StatusBadge = ({ status, size = 'md', withIcon = true, ...customProps }) => {
  const statusConfig = {
    active: {
      icon: CheckCircleIcon,
      bgColor: 'bg-green-100',
      textColor: 'text-green-800',
      label: 'Actif',
    },
    inactive: {
      icon: XCircleIcon,
      bgColor: 'bg-red-100',
      textColor: 'text-red-800',
      label: 'Inactif',
    },
    break: {
      icon: ClockIcon,
      bgColor: 'bg-yellow-100',
      textColor: 'text-yellow-800',
      label: 'Pause',
    },
    warning: {
      icon: ExclamationCircleIcon,
      bgColor: 'bg-orange-100',
      textColor: 'text-orange-800',
      label: 'Attention',
    },
    pending: {
      icon: ClockIcon,
      bgColor: 'bg-blue-100',
      textColor: 'text-blue-800',
      label: 'En attente',
    },
    completed: {
      icon: CheckCircleIcon,
      bgColor: 'bg-green-100',
      textColor: 'text-green-800',
      label: 'Terminé',
    },
    cancelled: {
      icon: XCircleIcon,
      bgColor: 'bg-red-100',
      textColor: 'text-red-800',
      label: 'Annulé',
    },
  };

  // Default to inactive status if the provided status doesn't exist in config
  const config = statusConfig[status] || statusConfig.inactive;
  const Icon = config.icon;

  // Size classes
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-0.5 text-sm',
    lg: 'px-3 py-1 text-base',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full ${config.bgColor} ${config.textColor} font-medium ${sizeClasses[size] || sizeClasses.md}`}
      {...customProps}
    >
      {withIcon && <Icon className={`mr-1 ${size === 'sm' ? 'h-3 w-3' : size === 'lg' ? 'h-5 w-5' : 'h-4 w-4'}`} />}
      {config.label}
    </span>
  );
};

export default StatusBadge;