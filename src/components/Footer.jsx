import { Github, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-50 via-white to-purple-50 border-t shadow-inner mt-8">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
        {/* Left Section */}
        <div>
          <h2 className="text-xl font-semibold text-gray-800">
            Resume Builder
          </h2>
          <p className="text-gray-600 mt-1">
            Build your professional resume in minutes. Simple, beautiful, and
            fast.
          </p>
        </div>

        {/* Center Quick Links */}
        <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4 md:mt-0">
          <Link to="/" className="text-gray-600 hover:text-blue-600 transition">
            Home
          </Link>
          <Link
            to="/editor"
            className="text-gray-600 hover:text-blue-600 transition"
          >
            Editor
          </Link>
        </div>

        {/* Right Section - Social Icons */}
        <div className="flex gap-5 mt-5 md:mt-0">
          <Link
            to="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-blue-600 transition"
          >
            <Github size={22} />
          </Link>
          <Link
            to="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-blue-600 transition"
          >
            <Linkedin size={22} />
          </Link>
          <Link
            to="mailto:contact@example.com"
            className="text-gray-600 hover:text-blue-600 transition"
          >
            <Mail size={22} />
          </Link>
        </div>
      </div>

      <div className="border-t mt-6 py-3 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Resume Builder — All Rights Reserved.
      </div>
    </footer>
  );
}

// Usage Example:
// import Footer from './components/Footer'
// Place <Footer /> inside App.jsx below Routes for a global footer section.
