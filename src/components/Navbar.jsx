import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-800">Ticket Now</h1>

        <div className="space-x-8 text-gray-600 font-medium">
          <Link
            to="/"
            className="hover:text-green-600 transition-colors duration-200"
          >
            Home
          </Link>
          <Link
            to="/"
            className="hover:text-green-600 transition-colors duration-200"
          >
            Movies
          </Link>
          <Link
            to="/"
            className="hover:text-green-600 transition-colors duration-200"
          >
            Theaters
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
