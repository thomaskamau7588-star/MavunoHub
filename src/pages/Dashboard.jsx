
import { signOut } from "firebase/auth";
import { auth } from "../firebase/config";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#F1F4F3] p-8">
      <div className="mx-auto max-w-5xl rounded-xl bg-white p-8 shadow">
        <h1 className="text-3xl font-bold text-[#176B70]">
          Welcome to MavunoHub!
        </h1>

        <p className="mt-3 text-[#293638]">
          Your farming journey starts here.
        </p>

        <button
          onClick={handleLogout}
          className="mt-6 rounded-lg bg-[#E87961] px-6 py-3 text-white"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
