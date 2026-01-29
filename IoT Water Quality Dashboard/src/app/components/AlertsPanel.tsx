import { motion } from "motion/react";
import { AlertCircle, CheckCircle, AlertTriangle, Clock } from "lucide-react";

interface Alert {
  id: number;
  severity: "safe" | "moderate" | "critical";
  parameter: string;
  message: string;
  timestamp: string;
  value: string;
}

const alerts: Alert[] = [
  {
    id: 1,
    severity: "safe",
    parameter: "pH Level",
    message: "pH levels returned to normal range",
    timestamp: "2 min ago",
    value: "7.2",
  },
  {
    id: 2,
    severity: "moderate",
    parameter: "Electrical Conductivity",
    message: "Conductivity approaching upper threshold",
    timestamp: "5 min ago",
    value: "480 μS/cm",
  },
  {
    id: 3,
    severity: "safe",
    parameter: "Dissolved Oxygen",
    message: "Oxygen levels optimal",
    timestamp: "8 min ago",
    value: "8.2 mg/L",
  },
  {
    id: 4,
    severity: "safe",
    parameter: "Temperature",
    message: "Temperature within safe range",
    timestamp: "12 min ago",
    value: "24.5°C",
  },
  {
    id: 5,
    severity: "moderate",
    parameter: "Turbidity",
    message: "Slight increase in turbidity detected",
    timestamp: "15 min ago",
    value: "4.2 NTU",
  },
];

export function AlertsPanel() {
  const getSeverityConfig = (severity: Alert["severity"]) => {
    switch (severity) {
      case "safe":
        return {
          icon: CheckCircle,
          bg: "bg-green-50 dark:bg-green-950/20",
          border: "border-green-200 dark:border-green-800",
          text: "text-green-700 dark:text-green-400",
          iconBg: "bg-green-100 dark:bg-green-900/50",
        };
      case "moderate":
        return {
          icon: AlertTriangle,
          bg: "bg-yellow-50 dark:bg-yellow-950/20",
          border: "border-yellow-200 dark:border-yellow-800",
          text: "text-yellow-700 dark:text-yellow-400",
          iconBg: "bg-yellow-100 dark:bg-yellow-900/50",
        };
      case "critical":
        return {
          icon: AlertCircle,
          bg: "bg-red-50 dark:bg-red-950/20",
          border: "border-red-200 dark:border-red-800",
          text: "text-red-700 dark:text-red-400",
          iconBg: "bg-red-100 dark:bg-red-900/50",
        };
    }
  };

  return (
    <section
      id="alerts"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent">
              Automated Alerts
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Real-time notifications when water quality parameters exceed safe
            thresholds
          </p>
        </div>

        {/* Alert Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gradient-to-br from-green-50 to-white dark:from-green-950/20 dark:to-gray-800 rounded-xl p-6 border border-green-200 dark:border-green-800 shadow-lg">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                3
              </h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Safe Status Alerts
            </p>
          </div>

          <div className="bg-gradient-to-br from-yellow-50 to-white dark:from-yellow-950/20 dark:to-gray-800 rounded-xl p-6 border border-yellow-200 dark:border-yellow-800 shadow-lg">
            <div className="flex items-center gap-3 mb-2">
              <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                2
              </h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Moderate Warnings
            </p>
          </div>

          <div className="bg-gradient-to-br from-red-50 to-white dark:from-red-950/20 dark:to-gray-800 rounded-xl p-6 border border-red-200 dark:border-red-800 shadow-lg">
            <div className="flex items-center gap-3 mb-2">
              <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                0
              </h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Critical Alerts
            </p>
          </div>
        </div>

        {/* Alerts List */}
        <div className="space-y-4">
          {alerts.map((alert, index) => {
            const config = getSeverityConfig(alert.severity);
            const Icon = config.icon;

            return (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className={`${config.bg} ${config.border} border rounded-xl p-4 sm:p-6 shadow-md hover:shadow-lg transition-all duration-300`}
              >
                <div className="flex items-start gap-4">
                  <div className={`${config.iconBg} p-3 rounded-lg shrink-0`}>
                    <Icon className={`w-6 h-6 ${config.text}`} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          {alert.parameter}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {alert.message}
                        </p>
                      </div>
                      <span
                        className={`text-lg font-bold ${config.text} shrink-0`}
                      >
                        {alert.value}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-500">
                      <Clock className="w-4 h-4" />
                      <span>{alert.timestamp}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Alert Configuration Info */}
        <div className="mt-12 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/20 dark:to-blue-950/20 rounded-xl p-6 border border-cyan-200 dark:border-cyan-800">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            Alert Configuration
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-600 dark:text-gray-400 mb-2">
                <strong className="text-gray-900 dark:text-white">
                  Notification Channels:
                </strong>{" "}
                Email, SMS, Mobile Push, Dashboard
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                <strong className="text-gray-900 dark:text-white">
                  Response Time:
                </strong>{" "}
                &lt; 5 seconds from detection
              </p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400 mb-2">
                <strong className="text-gray-900 dark:text-white">
                  Threshold Monitoring:
                </strong>{" "}
                24/7 automated surveillance
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                <strong className="text-gray-900 dark:text-white">
                  Alert History:
                </strong>{" "}
                90-day retention with export capability
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
