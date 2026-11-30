import {
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  ExclamationCircleIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/solid";

const iconMap = {
  completed: CheckCircleIcon,
  cancelled: XCircleIcon,
  pending: ClockIcon,
  warning: ExclamationCircleIcon,
};

const colorMap = {
  completed: "text-green-500",
  cancelled: "text-red-500",
  pending: "text-yellow-500",
  warning: "text-orange-500",
};

const bgColorMap = {
  completed: "bg-green-100",
  cancelled: "bg-red-100",
  pending: "bg-yellow-100",
  warning: "bg-orange-100",
  visit: "bg-blue-100",
  prospection: "bg-purple-100",
  alert: "bg-red-100",
};

const typeIconMap = {
  visit: CheckCircleIcon,
  prospection: MagnifyingGlassIcon,
  alert: ExclamationCircleIcon,
};

const typeColorMap = {
  visit: "text-blue-500",
  prospection: "text-purple-500",
  alert: "text-red-500",
};

const ActivityFeed = ({ activities }) => {
  if (!activities || activities.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <p className="text-gray-500">Aucune activité récente</p>
      </div>
    );
  }

  const getUniqueKey = (activity, index) => {
    if (activity.id) return activity.id;
    
    const timestamp = activity.timestamp || Date.now();
    return `activity-${activity.type || ''}-${activity.user || ''}-${timestamp}-${index}`;
  };

  return (
    <div className="flow-root">
      <ul className="-mb-8">
        {activities.map((activity, activityIdx) => {
          const StatusIcon = iconMap[activity.status] || ClockIcon;
          const TypeIcon = typeIconMap[activity.type] || CheckCircleIcon;
          
          // Generate a unique key for each activity
          const activityKey = getUniqueKey(activity, activityIdx);

          return (
            <li key={activityKey}>
              <div className="relative pb-8">
                {activityIdx !== activities.length - 1 ? (
                  <span
                    className="absolute top-5 left-5 -ml-px h-full w-0.5 bg-gray-200"
                    aria-hidden="true"
                  />
                ) : null}
                <div className="relative flex items-start space-x-3">
                  <div>
                    <div
                      className={`relative px-1 ${
                        bgColorMap[activity.type] || "bg-gray-100"
                      } rounded-full flex h-10 w-10 items-center justify-center ring-8 ring-white`}
                    >
                      <TypeIcon
                        className={`h-5 w-5 ${
                          typeColorMap[activity.type] || "text-gray-500"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div>
                      <div className="text-sm">
                        <span className="font-medium text-gray-900">
                          {activity.user}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm text-gray-500">
                        {activity.time} -{" "}
                        {activity.type === "visit"
                          ? `Visite: ${activity.salesPoint}`
                          : activity.type === "prospection"
                          ? `Prospection: ${activity.salesPoint}`
                          : activity.message}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center text-sm">
                      <StatusIcon
                        className={`flex-shrink-0 mr-1.5 h-5 w-5 ${
                          colorMap[activity.status] || "text-gray-400"
                        }`}
                        aria-hidden="true"
                      />
                      <p className="text-gray-500">
                        {activity.status === "completed" && "Terminé"}
                        {activity.status === "cancelled" && "Annulé"}
                        {activity.status === "pending" && "En attente"}
                        {activity.status === "warning" && "Alerte"}
                        {activity.duration && ` - Durée: ${activity.duration}`}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ActivityFeed;