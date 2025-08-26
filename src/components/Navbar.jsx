import React from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

// A beautiful, responsive navigation bar with a glassmorphic effect.
const Navbar = () => {
  const navigate = useNavigate();

  // The handleLogout function now includes a visual cue for a better user experience.
  const handleLogout = () => {
    // Clear mock auth state
    localStorage.removeItem("authUser");
    // Navigate to the login page after logging out.
    navigate("/login"); 
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-filter backdrop-blur-lg bg-white/30 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo / Brand - Aligned to the far left */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-extrabold tracking-wide text-indigo-800 flex items-center gap-2">
              <span className="text-3xl">🏋️</span> My Fitness App
            </h1>
          </div>

          {/* Links and Logout Button - Now in a single container with controlled spacing */}
          <div className="flex items-center space-x-6">
            {/* Links with equal gap */}
            <Link
              to="/"
              className="text-gray-800 hover:text-indigo-600 transition duration-300 transform hover:scale-105 font-medium"
            >
              Dashboard
            </Link>
            <Link
              to="/entries"
              className="text-gray-800 hover:text-indigo-600 transition duration-300 transform hover:scale-105 font-medium"
            >
              Entries
            </Link>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-full text-white bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 transition duration-300 shadow-lg transform hover:scale-105"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
