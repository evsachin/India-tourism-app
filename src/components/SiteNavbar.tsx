import { Link } from "react-router-dom";
import { useState } from "react";

export default function SiteNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 flex justify-between items-center h-16">

        <Link to="/" className="text-2xl font-bold text-blue-600">
          India Tourism
        </Link>

        <button 
          className="md:hidden text-gray-700"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        <div className={`md:flex gap-6 text-lg ${open ? "block" : "hidden"} md:block`}>
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/destinations" className="hover:text-blue-600">Destinations</Link>
          <Link to="/contact" className="hover:text-blue-600">Contact</Link>
        </div>

      </div>
    </nav>
  );
}
