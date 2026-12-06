
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/config";

function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const linkStyle = "hover:text-[#E87961] transition";

  return (
    <nav className="bg-[#176B70] px-4 py-4 text-white sm:px-6">
      <div className="mx-auto max-w-7xl">

        <div className="flex items-center justify-between gap-4">

          <Link
            to="/dashboard"
            onClick={closeMenu}
            className="shrink-0 text-2xl font-bold"
          >
            MavunoHub
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-md border border-white px-3 py-2 md:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>

          {/* Desktop navigation */}
          <div className="hidden flex-wrap items-center justify-end gap-x-5 gap-y-3 text-sm font-medium md:flex">

            <Link to="/dashboard" className={linkStyle}>
              Dashboard
            </Link>

            <Link to="/crops" className={linkStyle}>
              Crop Library
            </Link>

            <Link to="/my-farm" className={linkStyle}>
              My Farm
            </Link>

            <Link to="/weather" className={linkStyle}>
              Weather
            </Link>

            <Link to="/market-watch" className={linkStyle}>
              Market Watch
            </Link>

            <Link to="/farm-planner" className={linkStyle}>
              Farm Planner
            </Link>

            <Link to="/farm-budget" className={linkStyle}>
              Farm Budget
            </Link>

            <Link to="/profile" className={linkStyle}>
              Profile
            </Link>

            <button
              onClick={handleLogout}
              className="rounded-md bg-[#E87961] px-4 py-2 hover:bg-[#d96750]"
            >
              Logout
            </button>

          </div>
        </div>

        {/* Mobile navigation */}
        {menuOpen && (
          <div className="mt-5 flex flex-col gap-4 border-t border-white/20 pt-5 pb-2 text-sm font-medium md:hidden">

            <Link to="/dashboard" onClick={closeMenu}>
              Dashboard
            </Link>

            <Link to="/crops" onClick={closeMenu}>
              Crop Library
            </Link>

            <Link to="/my-farm" onClick={closeMenu}>
              My Farm
            </Link>

            <Link to="/weather" onClick={closeMenu}>
              Weather
            </Link>

            <Link to="/market-watch" onClick={closeMenu}>
              Market Watch
            </Link>

            <Link to="/farm-planner" onClick={closeMenu}>
              Farm Planner
            </Link>

            <Link to="/farm-budget" onClick={closeMenu}>
              Farm Budget
            </Link>

            <Link to="/profile" onClick={closeMenu}>
              Profile
            </Link>

            <button
              onClick={handleLogout}
              className="w-fit rounded-md bg-[#E87961] px-4 py-2"
            >
              Logout
            </button>

          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
