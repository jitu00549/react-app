import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto flex items-center justify-between px-4 py-3 md:py-4">
        {/* Logo */}
        <div className="text-2xl font-bold text-indigo-600">
          <Link to="/">TailGrids</Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <li><Link to="/" className="hover:text-indigo-600">Home</Link></li>
          <li><Link to="/about" className="hover:text-indigo-600">About</Link></li>
          <li><Link to="/services" className="hover:text-indigo-600">Services</Link></li>
          <li><Link to="/contact" className="hover:text-indigo-600">Contact</Link></li>
        </ul>

        {/* Button */}
        <div className="hidden md:block">
          <Link
            to="/signup"
            className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <span className="text-2xl">✖</span>
          ) : (
            <span className="text-2xl">☰</span>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden bg-white px-6 py-4 space-y-4 text-gray-700 font-medium border-t">
          <li><Link to="/" className="block hover:text-indigo-600">Home</Link></li>
          <li><Link to="/about" className="block hover:text-indigo-600">About</Link></li>
          <li><Link to="/services" className="block hover:text-indigo-600">Services</Link></li>
          <li><Link to="/contact" className="block hover:text-indigo-600">Contact</Link></li>
          <li>
            <Link
              to="/signup"
              className="block text-center px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              Sign Up
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
}
