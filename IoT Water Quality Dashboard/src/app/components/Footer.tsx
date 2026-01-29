import { Droplets, Mail, Github, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="bg-gradient-to-br from-gray-900 to-blue-950 dark:from-gray-950 dark:to-blue-950 text-white py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                <Droplets className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-semibold">
                Smart Water Quality Monitor
              </span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              An IoT-based real-time water quality monitoring system designed
              for environmental research, academic demonstrations, and smart
              city applications.
            </p>
            <div className="space-y-2 text-sm text-gray-400">
              <p>
                <strong className="text-white">Research Project</strong>
              </p>
              <p>Department of Environmental Engineering</p>
              <p>Institute of Technology and Innovation</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a
                  href="#home"
                  className="hover:text-cyan-400 transition-colors duration-200"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#dashboard"
                  className="hover:text-cyan-400 transition-colors duration-200"
                >
                  Dashboard
                </a>
              </li>
              <li>
                <a
                  href="#analytics"
                  className="hover:text-cyan-400 transition-colors duration-200"
                >
                  Analytics
                </a>
              </li>
              <li>
                <a
                  href="#alerts"
                  className="hover:text-cyan-400 transition-colors duration-200"
                >
                  Alerts
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-cyan-400 transition-colors duration-200"
                >
                  About
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Connect With Us</h3>
            <div className="space-y-4">
              <a
                href="mailto:waterquality@research.edu"
                className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors duration-200"
              >
                <Mail className="w-5 h-5" />
                <span>waterquality@research.edu</span>
              </a>

              <div className="flex gap-4 pt-2">
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 hover:bg-cyan-600 rounded-lg flex items-center justify-center transition-colors duration-200"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 hover:bg-cyan-600 rounded-lg flex items-center justify-center transition-colors duration-200"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 hover:bg-cyan-600 rounded-lg flex items-center justify-center transition-colors duration-200"
                  aria-label="Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>
              © {currentYear} Smart Water Quality Monitor. All rights reserved.
            </p>
            <p className="text-center md:text-right">
              Developed for Ideathons, Research Presentations & Academic Demos
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
