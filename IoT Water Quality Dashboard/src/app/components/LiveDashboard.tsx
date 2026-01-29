import { useState, useEffect } from "react";
import { SensorCard } from "@/app/components/SensorCard";
import {
  Droplets,
  Gauge,
  Thermometer,
  Wind,
  Zap,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/app/components/ui/button";

interface SensorData {
  name: string;
  value: string;
  unit: string;
  status: "safe" | "moderate" | "critical";
  icon: typeof Droplets;
  lastUpdated: string;
  range: string;
}

export function LiveDashboard() {
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Simulated real-time sensor data
  const [sensorData, setSensorData] = useState<SensorData[]>([
    {
      name: "pH Level",
      value: "7.2",
      unit: "pH",
      status: "safe",
      icon: Droplets,
      lastUpdated: "2s ago",
      range: "6.5-8.5",
    },
    {
      name: "Turbidity",
      value: "3.4",
      unit: "NTU",
      status: "safe",
      icon: Gauge,
      lastUpdated: "2s ago",
      range: "0-5",
    },
    {
      name: "Temperature",
      value: "24.5",
      unit: "°C",
      status: "safe",
      icon: Thermometer,
      lastUpdated: "2s ago",
      range: "20-30",
    },
    {
      name: "Dissolved Oxygen",
      value: "8.2",
      unit: "mg/L",
      status: "safe",
      icon: Wind,
      lastUpdated: "2s ago",
      range: "6-10",
    },
    {
      name: "Electrical Conductivity",
      value: "450",
      unit: "μS/cm",
      status: "moderate",
      icon: Zap,
      lastUpdated: "2s ago",
      range: "50-500",
    },
  ]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSensorData((prevData) =>
        prevData.map((sensor) => {
          // Simulate small random variations
          const currentValue = parseFloat(sensor.value);
          let newValue: number;
          let newStatus: "safe" | "moderate" | "critical" = sensor.status;

          switch (sensor.name) {
            case "pH Level":
              newValue = currentValue + (Math.random() - 0.5) * 0.2;
              newStatus =
                newValue < 6.5 || newValue > 8.5
                  ? "critical"
                  : newValue < 7 || newValue > 8
                  ? "moderate"
                  : "safe";
              break;
            case "Turbidity":
              newValue = Math.max(0, currentValue + (Math.random() - 0.5) * 0.5);
              newStatus =
                newValue > 5 ? "critical" : newValue > 4 ? "moderate" : "safe";
              break;
            case "Temperature":
              newValue = currentValue + (Math.random() - 0.5) * 0.5;
              newStatus =
                newValue < 15 || newValue > 30
                  ? "critical"
                  : newValue < 18 || newValue > 28
                  ? "moderate"
                  : "safe";
              break;
            case "Dissolved Oxygen":
              newValue = currentValue + (Math.random() - 0.5) * 0.3;
              newStatus =
                newValue < 5 ? "critical" : newValue < 6 ? "moderate" : "safe";
              break;
            case "Electrical Conductivity":
              newValue = currentValue + (Math.random() - 0.5) * 20;
              newStatus =
                newValue > 800
                  ? "critical"
                  : newValue > 500
                  ? "moderate"
                  : "safe";
              break;
            default:
              newValue = currentValue;
          }

          return {
            ...sensor,
            value: newValue.toFixed(sensor.unit === "μS/cm" ? 0 : 1),
            status: newStatus,
            lastUpdated: "2s ago",
          };
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setLastRefresh(new Date());
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  return (
    <section
      id="dashboard"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-cyan-50/30 to-blue-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-blue-950/20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent">
              Live Sensor Monitoring
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-6">
            Real-time water quality parameters with automated status
            classification
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button
              onClick={handleRefresh}
              variant="outline"
              size="sm"
              className="gap-2"
              disabled={isRefreshing}
            >
              <RefreshCw
                className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`}
              />
              Refresh Data
            </Button>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Last updated: {lastRefresh.toLocaleTimeString()}
            </span>
          </div>
        </div>

        {/* Sensor Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sensorData.map((sensor, index) => (
            <SensorCard key={index} {...sensor} />
          ))}
        </div>

        {/* Legend */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-gray-700 dark:text-gray-300">
              Safe - Within normal range
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="text-gray-700 dark:text-gray-300">
              Moderate - Approaching limits
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-gray-700 dark:text-gray-300">
              Critical - Exceeds safe limits
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
