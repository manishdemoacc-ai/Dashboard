import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";

interface SensorCardProps {
  name: string;
  value: string;
  unit: string;
  status: "safe" | "moderate" | "critical";
  icon: LucideIcon;
  lastUpdated: string;
  range: string;
}

export function SensorCard({
  name,
  value,
  unit,
  status,
  icon: Icon,
  lastUpdated,
  range,
}: SensorCardProps) {
  const statusConfig = {
    safe: {
      bg: "bg-green-50 dark:bg-green-950/30",
      border: "border-green-200 dark:border-green-800",
      text: "text-green-700 dark:text-green-400",
      badge: "bg-green-500 dark:bg-green-600",
      glow: "shadow-green-200/50 dark:shadow-green-900/50",
    },
    moderate: {
      bg: "bg-yellow-50 dark:bg-yellow-950/30",
      border: "border-yellow-200 dark:border-yellow-800",
      text: "text-yellow-700 dark:text-yellow-400",
      badge: "bg-yellow-500 dark:bg-yellow-600",
      glow: "shadow-yellow-200/50 dark:shadow-yellow-900/50",
    },
    critical: {
      bg: "bg-red-50 dark:bg-red-950/30",
      border: "border-red-200 dark:border-red-800",
      text: "text-red-700 dark:text-red-400",
      badge: "bg-red-500 dark:bg-red-600",
      glow: "shadow-red-200/50 dark:shadow-red-900/50",
    },
  };

  const config = statusConfig[status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.02, y: -4 }}
      className={`${config.bg} ${config.border} border-2 rounded-2xl p-6 shadow-xl ${config.glow} transition-all duration-300 hover:shadow-2xl`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-xl ${config.text} bg-white/50 dark:bg-gray-900/50`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${config.badge} animate-pulse`} />
          <span className="text-xs text-gray-600 dark:text-gray-400 capitalize">
            {status}
          </span>
        </div>
      </div>

      <h3 className="text-gray-900 dark:text-white mb-2">{name}</h3>

      <div className="flex items-baseline gap-2 mb-4">
        <span className={`text-4xl font-bold ${config.text}`}>{value}</span>
        <span className="text-lg text-gray-500 dark:text-gray-400">{unit}</span>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between items-center">
          <span className="text-gray-600 dark:text-gray-400">Range:</span>
          <span className="text-gray-900 dark:text-white font-medium">
            {range}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-600 dark:text-gray-400">Updated:</span>
          <span className="text-gray-900 dark:text-white font-medium">
            {lastUpdated}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
