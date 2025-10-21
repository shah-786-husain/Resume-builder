import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Editor", path: "/editor" },
  ];

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600">Resume Builder</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`text-lg font-medium transition-colors duration-200 hover:text-blue-600 ${
                  location.pathname === link.path
                    ? "text-blue-600 underline"
                    : "text-gray-700"
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* GitHub Button (Desktop) */}
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          GitHub
        </a>

        {/* Hamburger Button (Mobile) */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={toggleMenu}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white border-t transition-all duration-300 ease-in-out overflow-hidden ${
          menuOpen ? "max-h-60 shadow-lg" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col items-center py-3 space-y-3">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                onClick={closeMenu}
                className={`block text-lg font-medium transition-colors duration-200 hover:text-blue-600 ${
                  location.pathname === link.path
                    ? "text-blue-600 underline"
                    : "text-gray-700"
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}

          <Link
            to="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            GitHub
          </Link>
        </ul>
      </div>
    </nav>
  );
}

//  Features:
// - Sticky navbar with shadow
// - Hamburger menu on mobile (smooth slide-down)
// - Active link highlighting
// - GitHub button for external link
// - Accessible and responsive
