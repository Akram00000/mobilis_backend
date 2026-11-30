import {
  ArrowTrendingDownIcon,
  ArrowTrendingUpIcon,
} from "@heroicons/react/24/solid";

const StatCard = ({ title, value, total, icon: Icon, color, trend }) => {
  // Define color classes based on the color prop
  const colorClasses = {
    blue: {
      bg: "bg-blue-100",
      text: "text-blue-800",
      icon: "text-blue-600",
    },
    green: {
      bg: "bg-green-100",
      text: "text-green-800",
      icon: "text-green-600",
    },
    red: {
      bg: "bg-red-100",
      text: "text-red-800",
      icon: "text-red-600",
    },
    yellow: {
      bg: "bg-yellow-100",
      text: "text-yellow-800",
      icon: "text-yellow-600",
    },
    purple: {
      bg: "bg-purple-100",
      text: "text-purple-800",
      icon: "text-purple-600",
    },
    indigo: {
      bg: "bg-indigo-100",
      text: "text-indigo-800",
      icon: "text-indigo-600",
    },
  };

  const classes = colorClasses[color] || colorClasses.blue;

  return (
    <div className="overflow-hidden bg-white rounded-lg shadow">
      <div className="p-5">
        <div className="flex items-center">
          <div className={`flex-shrink-0 p-3 rounded-md ${classes.bg}`}>
            <Icon className={`w-6 h-6 ${classes.icon}`} />
          </div>
          <div className="flex-1 w-0 ml-5">
            <dt className="text-sm font-medium text-gray-500 truncate">
              {title}
            </dt>
            <dd className="flex items-baseline">
              <div className="text-2xl font-semibold text-gray-900">
                {value}
              </div>
              {total && (
                <div className="ml-2 text-sm text-gray-500">sur {total}</div>
              )}
            </dd>
          </div>
        </div>
      </div>
      {trend !== undefined && (
        <div className="px-5 py-3 bg-gray-50">
          <div className="flex items-center">
            {trend > 0 ? (
              <ArrowTrendingUpIcon className="w-5 h-5 mr-1 text-green-500" />
            ) : (
              <ArrowTrendingDownIcon className="w-5 h-5 mr-1 text-red-500" />
            )}
            <span
              className={`text-sm font-medium ${
                trend > 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              {trend > 0 ? "+" : ""}
              {trend}%
            </span>
            <span className="ml-2 text-sm text-gray-500">
              par rapport au mois dernier
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default StatCard;
