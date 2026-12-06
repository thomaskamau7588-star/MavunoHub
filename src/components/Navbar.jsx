
import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/config";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav className="bg-[#176B70] text-white px-6 py-4">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">

        <Link to="/dashboard" className="text-2xl font-bold">
          MavunoHub
        </Link>

        <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
          <Link to="/dashboard" className="hover:text-[#E87961]">
            Dashboard
          </Link>

          <Link to="/crops" className="hover:text-[#E87961]">
            Crop Library
          </Link>

          <Link to="/my-farm" className="hover:text-[#E87961]">
            My Farm
          </Link>

          <Link to="/weather" className="hover:text-[#E87961]">
            Weather
          </Link>

          <Link to="/market-watch" className="hover:text-[#E87961]">
            Market Watch
          </Link>

          <button
            onClick={handleLogout}
            className="bg-[#E87961] px-4 py-2 rounded-md hover:bg-[#d96750]"
          >
            Logout
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
