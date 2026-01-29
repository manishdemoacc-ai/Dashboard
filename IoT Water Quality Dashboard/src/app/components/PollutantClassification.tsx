import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const pollutantData = [
  { name: "Microplastics", value: 35, color: "#0ea5e9" },
  { name: "Heavy Metals", value: 28, color: "#f59e0b" },
  { name: "Combined Pollution", value: 37, color: "#ef4444" },
];

const barChartData = [
  {
    category: "Microplastics",
    detection: 35,
    threshold: 50,
  },
  {
    category: "Heavy Metals",
    detection: 28,
    threshold: 50,
  },
  {
    category: "Combined",
    detection: 37,
    threshold: 50,
  },
];

export function PollutantClassification() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-blue-50/30 to-cyan-50/30 dark:from-gray-900 dark:via-blue-950/20 dark:to-cyan-950/20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent">
              Pollutant Classification
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            AI-powered contamination source identification and classification
          </p>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Bar Chart */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-cyan-100 dark:border-cyan-900">
            <h3 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">
              Detection Levels vs Thresholds
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barChartData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis
                  dataKey="category"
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
                <Bar
                  dataKey="detection"
                  fill="#0ea5e9"
                  name="Current Level (%)"
                  radius={[8, 8, 0, 0]}
                />
                <Bar
                  dataKey="threshold"
                  fill="#94a3b8"
                  name="Safe Threshold (%)"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-blue-100 dark:border-blue-900">
            <h3 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">
              Pollution Distribution
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pollutantData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) =>
                    `${name}: ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pollutantData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(255, 255, 255, 0.95)",
                    border: "1px solid #e5e7eb",
                    borderRadius: "0.5rem",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pollution Categories Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Microplastics */}
          <div className="bg-gradient-to-br from-cyan-50 to-white dark:from-cyan-950/20 dark:to-gray-800 rounded-xl p-6 border border-cyan-200 dark:border-cyan-800 shadow-lg">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-4 h-4 rounded-full bg-[#0ea5e9]" />
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                Microplastics
              </h4>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              Tiny plastic particles from consumer products, packaging, and
              industrial waste.
            </p>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-500">
                Detection Rate
              </span>
              <span className="font-semibold text-cyan-600 dark:text-cyan-400">
                35%
              </span>
            </div>
          </div>

          {/* Heavy Metals */}
          <div className="bg-gradient-to-br from-amber-50 to-white dark:from-amber-950/20 dark:to-gray-800 rounded-xl p-6 border border-amber-200 dark:border-amber-800 shadow-lg">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-4 h-4 rounded-full bg-[#f59e0b]" />
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                Heavy Metals
              </h4>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              Lead, mercury, and cadmium from industrial discharge and mining
              activities.
            </p>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-500">
                Detection Rate
              </span>
              <span className="font-semibold text-amber-600 dark:text-amber-400">
                28%
              </span>
            </div>
          </div>

          {/* Combined Pollution */}
          <div className="bg-gradient-to-br from-red-50 to-white dark:from-red-950/20 dark:to-gray-800 rounded-xl p-6 border border-red-200 dark:border-red-800 shadow-lg">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-4 h-4 rounded-full bg-[#ef4444]" />
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                Combined Pollution
              </h4>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              Multiple contaminant sources including organic and inorganic
              pollutants.
            </p>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-500">
                Detection Rate
              </span>
              <span className="font-semibold text-red-600 dark:text-red-400">
                37%
              </span>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 bg-blue-50 dark:bg-blue-950/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            Classification Methodology
          </h4>
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
            Our AI-powered system uses machine learning algorithms to analyze
            sensor data patterns and classify contamination sources. The system
            combines spectral analysis, conductivity patterns, and chemical
            signatures to identify the primary pollution source with high
            accuracy. Regular calibration ensures reliable classification across
            various environmental conditions.
          </p>
        </div>
      </div>
    </section>
  );
}
