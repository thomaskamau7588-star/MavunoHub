
import { useState, useEffect } from "react";
import { signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { Link, useNavigate } from "react-router-dom";

import { auth, db } from "../firebase/config";

function Dashboard() {
  const navigate = useNavigate();

  const [farmer, setFarmer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [error, setError] = useState("");

  // Load farmer details from Firestore
  useEffect(() => {
    const getFarmerDetails = async () => {
      try {
        const user = auth.currentUser;

        if (!user) {
          navigate("/login", { replace: true });
          return;
        }

        const userDoc = await getDoc(doc(db, "users", user.uid));

        if (userDoc.exists()) {
          setFarmer(userDoc.data());
        } else {
          setError("Farmer profile could not be found.");
        }
      } catch (error) {
        console.error("Profile error:", error);
        setError("Unable to load your profile. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    getFarmerDetails();
  }, [navigate]);

  // Log out the farmer
  const handleLogout = async () => {
    setLogoutLoading(true);

    try {
      await signOut(auth);
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout error:", error);
      setError("Unable to log out. Please try again.");
      setLogoutLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F1F4F3]">
        <p className="text-lg font-medium text-[#176B70]">
          Loading your dashboard...
        </p>
      </div>
    );
  }

  const farmerName =
    farmer?.fullName || auth.currentUser?.displayName || "Farmer";

  return (
    <div className="min-h-screen bg-[#F1F4F3] md:flex">

      {/* Sidebar */}
      <aside className="w-full bg-[#176B70] p-6 text-white md:min-h-screen md:w-64">
        <h1 className="mb-2 text-2xl font-bold">MavunoHub</h1>

        <p className="mb-8 text-sm text-white/80">
          Growing smarter, harvesting better.
        </p>

        <nav className="space-y-3">
          <Link
            to="/dashboard"
            className="block rounded-lg bg-white/20 p-3"
          >
            Dashboard
          </Link>

          <Link
            to="/crops"
            className="block rounded-lg p-3 hover:bg-white/20"
          >
            Crop Library
          </Link>

          <Link
            to="/my-farm"
            className="block rounded-lg p-3 hover:bg-white/20"
          >
            My Farm
          </Link>

          <Link
            to="/weather"
            className="block rounded-lg p-3 hover:bg-white/20"
          >
            Weather
          </Link>

          <Link
            to="/market-watch"
            className="block rounded-lg p-3 hover:bg-white/20"
          >
            Market Watch
          </Link>

          <Link
            to="/budget"
            className="block rounded-lg p-3 hover:bg-white/20"
          >
            Farm Budget
          </Link>

          <Link
            to="/profile"
            className="block rounded-lg p-3 hover:bg-white/20"
          >
            Profile
          </Link>
        </nav>

        <button
          onClick={handleLogout}
          disabled={logoutLoading}
          className="mt-8 w-full rounded-lg bg-[#E87961] p-3 font-semibold hover:opacity-90 disabled:opacity-60"
        >
          {logoutLoading ? "Logging out..." : "Logout"}
        </button>
      </aside>

      {/* Main dashboard */}
      <main className="flex-1 p-6 md:p-10">

        {/* Welcome section */}
        <div className="mb-8">
          <p className="font-medium text-[#E87961]">
            FARMER DASHBOARD
          </p>

          <h2 className="mt-2 text-3xl font-bold text-[#293638]">
            Welcome back, {farmerName}!
          </h2>

          <p className="mt-2 text-gray-600">
            {farmer?.county
              ? `Farming from ${farmer.county} County.`
              : "Here's an overview of your farming activities."}
          </p>
        </div>

        {error && (
          <p className="mb-6 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </p>
        )}

        {/* Overview cards */}
        <section className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">My Crops</p>
            <h3 className="mt-3 text-3xl font-bold text-[#176B70]">0</h3>
            <p className="mt-2 text-sm text-gray-500">
              Crops being tracked
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Farm Activities</p>
            <h3 className="mt-3 text-3xl font-bold text-[#176B70]">0</h3>
            <p className="mt-2 text-sm text-gray-500">
              Activities recorded
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Farm Expenses</p>
            <h3 className="mt-3 text-3xl font-bold text-[#176B70]">
              KSh 0
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Total recorded expenses
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Farm Income</p>
            <h3 className="mt-3 text-3xl font-bold text-[#176B70]">
              KSh 0
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Total recorded income
            </p>
          </div>

        </section>

        {/* Quick actions */}
        <section className="mb-10">
          <h3 className="mb-5 text-xl font-bold text-[#293638]">
            Quick Actions
          </h3>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            <Link
              to="/crops"
              className="rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <h4 className="font-bold text-[#176B70]">
                Explore Crops
              </h4>
              <p className="mt-2 text-sm text-gray-600">
                Discover crops and learn how to grow them.
              </p>
            </Link>

            <Link
              to="/my-farm"
              className="rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <h4 className="font-bold text-[#176B70]">
                Manage My Farm
              </h4>
              <p className="mt-2 text-sm text-gray-600">
                Keep track of crops planted on your farm.
              </p>
            </Link>

            <Link
              to="/market-watch"
              className="rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <h4 className="font-bold text-[#176B70]">
                Check Market Prices
              </h4>
              <p className="mt-2 text-sm text-gray-600">
                Explore agricultural market information.
              </p>
            </Link>

          </div>
        </section>

        {/* Recent activities */}
        <section className="rounded-xl bg-white p-6 shadow-sm">
          <h3 className="text-xl font-bold text-[#293638]">
            Recent Farm Activities
          </h3>

          <div className="py-10 text-center">
            <p className="font-semibold text-[#293638]">
              No activities yet
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Your recent farming activities will appear here.
            </p>
          </div>
        </section>

      </main>
    </div>
  );
}

export default Dashboard;
