
import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/config";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const farmerName = auth.currentUser?.displayName || "Farmer";

  const handleLogout = async () => {
    setLoading(true);

    try {
      await signOut(auth);
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout error:", error.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F1F4F3] md:flex">

      {/* Sidebar */}
      <aside className="w-full bg-[#176B70] p-6 text-white md:min-h-screen md:w-64">

        <h1 className="mb-8 text-2xl font-bold">
          MavunoHub
        </h1>

        <nav className="space-y-4">
          <a href="/dashboard" className="block rounded-lg bg-white/20 p-3">
            Dashboard
          </a>

          <a href="/crops" className="block rounded-lg p-3 hover:bg-white/20">
            Crop Library
          </a>

          <a href="/my-farm" className="block rounded-lg p-3 hover:bg-white/20">
            My Farm
          </a>

          <a href="/weather" className="block rounded-lg p-3 hover:bg-white/20">
            Weather
          </a>

          <a href="/market-watch" className="block rounded-lg p-3 hover:bg-white/20">
            Market Watch
          </a>

          <a href="/budget" className="block rounded-lg p-3 hover:bg-white/20">
            Farm Budget
          </a>

          <a href="/profile" className="block rounded-lg p-3 hover:bg-white/20">
            Profile
          </a>
        </nav>

        <button
          onClick={handleLogout}
          disabled={loading}
          className="mt-8 w-full rounded-lg bg-[#E87961] p-3 font-semibold hover:opacity-90"
        >
          {loading ? "Logging out..." : "Logout"}
        </button>

      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10">

        <div className="mb-8">
          <p className="text-gray-500">Farmer Dashboard</p>

          <h2 className="mt-2 text-3xl font-bold text-[#293638]">
            Welcome back, {farmerName}!
          </h2>

          <p className="mt-2 text-gray-600">
            Here's an overview of your farming activities.
          </p>
        </div>

        {/* Overview Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-gray-500">My Crops</p>
            <h3 className="mt-3 text-3xl font-bold text-[#176B70]">0</h3>
            <p className="mt-2 text-sm text-gray-500">Crops being tracked</p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-gray-500">Farm Activities</p>
            <h3 className="mt-3 text-3xl font-bold text-[#176B70]">0</h3>
            <p className="mt-2 text-sm text-gray-500">Activities recorded</p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-gray-500">Farm Expenses</p>
            <h3 className="mt-3 text-3xl font-bold text-[#176B70]">KSh 0</h3>
            <p className="mt-2 text-sm text-gray-500">Recorded expenses</p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-gray-500">Farm Income</p>
            <h3 className="mt-3 text-3xl font-bold text-[#176B70]">KSh 0</h3>
            <p className="mt-2 text-sm text-gray-500">Recorded income</p>
          </div>

        </div>

        {/* Quick Actions */}
        <section className="mt-10">
          <h3 className="mb-5 text-xl font-bold text-[#293638]">
            Quick Actions
          </h3>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h4 className="font-semibold text-[#176B70]">
                Explore Crops
              </h4>
              <p className="mt-2 text-sm text-gray-600">
                Discover crops and learn how to grow them.
              </p>
            </div>

            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h4 className="font-semibold text-[#176B70]">
                Manage My Farm
              </h4>
              <p className="mt-2 text-sm text-gray-600">
                Keep track of the crops you are growing.
              </p>
            </div>

            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h4 className="font-semibold text-[#176B70]">
                Check Market Prices
              </h4>
              <p className="mt-2 text-sm text-gray-600">
                Stay informed about agricultural market prices.
              </p>
            </div>

          </div>
        </section>

        {/* Recent Activities */}
        <section className="mt-10 rounded-xl bg-white p-6 shadow-sm">
          <h3 className="text-xl font-bold text-[#293638]">
            Recent Farm Activities
          </h3>

          <p className="mt-4 text-gray-500">
            No farm activities recorded yet. Start by adding your first crop.
          </p>
        </section>

      </main>
    </div>
  );
}

export default Dashboard;
