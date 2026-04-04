import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("theme") === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  const toggleTheme = () => {
    if (dark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setDark(!dark);
  };

  return (
    <nav className="fixed w-full top-0 z-50 bg-white dark:bg-gray-900 text-black dark:text-white shadow-md">
      <div className="flex justify-between items-center px-4 md:px-8 py-4">
      <h1 className="text-xl md:text-2xl font-bold flex items-center gap-2">
      <img 
  src="/images/design.jpg" 
  alt="Logo" 
  className="w-10 h-10 rounded-full object-cover border-2 border-gray-200 dark:border-gray-700 shadow-sm" 
/>
  LuxuryNest
</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center">
          <Link to="/">Home</Link>
          <Link to="/properties">Properties</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        

          <button onClick={toggleTheme} className="border px-3 py-1 rounded">
            {dark ? "☀️" : "🌙"}
          </button>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col bg-white dark:bg-gray-900 p-4 space-y-3">
          <Link to="/">Home</Link>
          <Link to="/properties">Properties</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          

          <button onClick={toggleTheme} className="border px-3 py-1 rounded">
            {dark ? "☀️" : "🌙"}
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;