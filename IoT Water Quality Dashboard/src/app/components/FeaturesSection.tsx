import { motion } from "motion/react";
import {
  Activity,
  BarChart3,
  Bell,
  Cloud,
  Network,
  Shield,
} from "lucide-react";

const features = [
  {
    icon: Activity,
    title: "Real-time Monitoring",
    description:
      "Continuous sensor data collection with live updates every 2 seconds for instant water quality assessment.",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    icon: BarChart3,
    title: "Data Visualization",
    description:
      "Interactive charts and graphs with customizable time ranges for comprehensive trend analysis.",
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    icon: Bell,
    title: "Threshold-based Alerts",
    description:
      "Automated notifications when parameters exceed safe limits, ensuring rapid response to water quality issues.",
    gradient: "from-indigo-500 to-purple-500",
  },
  {
    icon: Cloud,
    title: "Cloud-based Access",
    description:
      "Secure remote monitoring from anywhere with cloud storage and synchronized data across devices.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Network,
    title: "Scalable IoT Architecture",
    description:
      "Modular design supporting multiple sensor nodes with seamless integration and expansion capabilities.",
    gradient: "from-pink-500 to-rose-500",
  },
  {
    icon: Shield,
    title: "Data Security",
    description:
      "End-to-end encryption with secure API endpoints and role-based access control for data protection.",
    gradient: "from-rose-500 to-orange-500",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="about"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-blue-50/30 to-white dark:from-gray-900 dark:via-blue-950/20 dark:to-gray-900"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent">
              Key Features
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Advanced IoT technology combined with intelligent analytics for
            comprehensive water quality management
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -8 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 group"
              >
                <div
                  className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Tech Stack */}
        <div className="mt-16 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/20 dark:to-blue-950/20 rounded-2xl p-8 border border-cyan-200 dark:border-cyan-800">
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 text-center">
            Technology Stack
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { name: "React", desc: "Frontend Framework" },
              { name: "IoT Sensors", desc: "Hardware Layer" },
              { name: "Cloud Platform", desc: "Data Storage" },
              { name: "Machine Learning", desc: "Classification" },
            ].map((tech, index) => (
              <div key={index} className="space-y-2">
                <div className="text-lg font-semibold text-gray-900 dark:text-white">
                  {tech.name}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {tech.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
