import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Button } from "@/app/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/app/components/ui/tabs";

type TimeRange = "hour" | "day" | "week";

// Generate mock historical data
const generateHistoricalData = (range: TimeRange) => {
  const now = new Date();
  const data = [];
  let points = 0;
  let interval = 0;

  switch (range) {
    case "hour":
      points = 12;
      interval = 5; // 5 minutes
      break;
    case "day":
      points = 24;
      interval = 60; // 1 hour
      break;
    case "week":
      points = 7;
      interval = 1440; // 1 day
      break;
  }

  for (let i = points - 1; i >= 0; i--) {
    const time = new Date(now.getTime() - i * interval * 60000);
    const timeLabel =
      range === "week"
        ? time.toLocaleDateString("en-US", { weekday: "short" })
        : time.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
          });

    data.push({
      time: timeLabel,
      pH: 7.0 + Math.random() * 0.5,
      turbidity: 2.0 + Math.random() * 2,
      temperature: 23 + Math.random() * 3,
      dissolvedOxygen: 7.5 + Math.random() * 1.5,
      conductivity: 400 + Math.random() * 100,
    });
  }

  return data;
};

export function TimeSeriesCharts() {
  const [timeRange, setTimeRange] = useState<TimeRange>("hour");
  const [data] = useState(() => ({
    hour: generateHistoricalData("hour"),
    day: generateHistoricalData("day"),
    week: generateHistoricalData("week"),
  }));

  const currentData = data[timeRange];

  return (
    <section
      id="analytics"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent">
              Historical Trends
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Analyze water quality patterns over time with interactive
            visualizations
          </p>
        </div>

        {/* Time Range Filter */}
        <div className="flex justify-center mb-8">
          <Tabs value={timeRange} onValueChange={(v) => setTimeRange(v as TimeRange)}>
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="hour">Last Hour</TabsTrigger>
              <TabsTrigger value="day">Last Day</TabsTrigger>
              <TabsTrigger value="week">Last Week</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Charts Grid */}
        <div className="space-y-8">
          {/* pH Level Chart */}
          <div className="bg-gradient-to-br from-white to-cyan-50/50 dark:from-gray-800 dark:to-cyan-950/20 rounded-2xl p-6 shadow-xl border border-cyan-100 dark:border-cyan-900">
            <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
              pH Level Trends
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={currentData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis
                  dataKey="time"
                  stroke="currentColor"
                  className="text-gray-600 dark:text-gray-400"
                />
                <YAxis
                  stroke="currentColor"
                  className="text-gray-600 dark:text-gray-400"
                  domain={[6, 9]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(255, 255, 255, 0.95)",
                    border: "1px solid #e5e7eb",
                    borderRadius: "0.5rem",
                  }}
                  labelStyle={{ color: "#374151" }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="pH"
                  stroke="#0ea5e9"
                  strokeWidth={3}
                  dot={{ fill: "#0ea5e9", r: 4 }}
                  activeDot={{ r: 6 }}
                  name="pH Level"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Multi-parameter Chart */}
          <div className="bg-gradient-to-br from-white to-blue-50/50 dark:from-gray-800 dark:to-blue-950/20 rounded-2xl p-6 shadow-xl border border-blue-100 dark:border-blue-900">
            <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
              Multi-Parameter Analysis
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={currentData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis
                  dataKey="time"
                  stroke="currentColor"
                  className="text-gray-600 dark:text-gray-400"
                />
                <YAxis
                  stroke="currentColor"
                  className="text-gray-600 dark:text-gray-400"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(255, 255, 255, 0.95)",
                    border: "1px solid #e5e7eb",
                    borderRadius: "0.5rem",
                  }}
                  labelStyle={{ color: "#374151" }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="turbidity"
                  stroke="#14b8a6"
                  strokeWidth={2}
                  dot={{ fill: "#14b8a6", r: 3 }}
                  name="Turbidity (NTU)"
                />
                <Line
                  type="monotone"
                  dataKey="dissolvedOxygen"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: "#3b82f6", r: 3 }}
                  name="Dissolved O₂ (mg/L)"
                />
                <Line
                  type="monotone"
                  dataKey="temperature"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  dot={{ fill: "#f59e0b", r: 3 }}
                  name="Temperature (°C)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
