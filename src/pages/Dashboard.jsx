
import { useState, useEffect } from "react";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase/config";

function Dashboard() {
  const [farmer, setFarmer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load farmer details from Firestore
  useEffect(() => {
    const getFarmerDetails = async () => {
      try {
        const user = auth.currentUser;

        if (!user) {
          setError("Please log in to view your dashboard.");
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
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#F1F4F3] px-4">
        <p className="text-center text-lg font-medium text-[#176B70]">
          Loading your dashboard...
        </p>
      </div>
    );
  }

  const farmerName =
    farmer?.fullName || auth.currentUser?.displayName || "Farmer";

  return (
    <div className="min-h-full bg-[#F1F4F3] px-4 py-6 sm:px-6 md:px-10 md:py-10">

      <div className="mx-auto max-w-7xl">

        {/* Welcome section */}
        <section className="mb-8">
          <p className="font-medium text-sm text-[#E87961]">
            FARMER DASHBOARD
          </p>

          <h1 className="mt-2 text-2xl font-bold text-[#293638] sm:text-3xl">
            Welcome back, {farmerName}!
          </h1>

          <p className="mt-2 text-sm text-gray-600 sm:text-base">
            {farmer?.county
              ? `Farming from ${farmer.county} County.`
              : "Here's an overview of your farming activities."}
          </p>
        </section>

        {/* Error message */}
        {error && (
          <p className="mb-6 rounded-lg bg-red-100 p-4 text-sm text-red-700">
            {error}
          </p>
        )}

        {/* Overview cards */}
        <section className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-xl bg-white p-5 shadow-sm sm:p-6">
            <p className="text-sm text-gray-500">My Crops</p>
            <h3 className="mt-3 text-2xl font-bold text-[#176B70] sm:text-3xl">
              0
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Crops being tracked
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm sm:p-6">
            <p className="text-sm text-gray-500">Farm Activities</p>
            <h3 className="mt-3 text-2xl font-bold text-[#176B70] sm:text-3xl">
              0
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Activities recorded
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm sm:p-6">
            <p className="text-sm text-gray-500">Farm Expenses</p>
            <h3 className="mt-3 text-2xl font-bold text-[#176B70] sm:text-3xl">
              KSh 0
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Total recorded expenses
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm sm:p-6">
            <p className="text-sm text-gray-500">Farm Income</p>
            <h3 className="mt-3 text-2xl font-bold text-[#176B70] sm:text-3xl">
              KSh 0
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Total recorded income
            </p>
          </div>

        </section>

        {/* Quick actions */}
        <section className="mb-10">
          <h2 className="mb-5 text-xl font-bold text-[#293638]">
            Quick Actions
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

            <a
              href="/crops"
              className="rounded-xl bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
            >
              <h3 className="font-bold text-[#176B70]">
                Explore Crops
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Discover crops and learn how to grow them.
              </p>
            </a>

            <a
              href="/my-farm"
              className="rounded-xl bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
            >
              <h3 className="font-bold text-[#176B70]">
                Manage My Farm
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Keep track of crops planted on your farm.
              </p>
            </a>

            <a
              href="/market-watch"
              className="rounded-xl bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
            >
              <h3 className="font-bold text-[#176B70]">
                Check Market Prices
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Explore agricultural market information.
              </p>
            </a>

          </div>
        </section>

        {/* Recent activities */}
        <section className="rounded-xl bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-xl font-bold text-[#293638]">
            Recent Farm Activities
          </h2>

          <div className="py-10 text-center">
            <p className="font-semibold text-[#293638]">
              No activities yet
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Your recent farming activities will appear here.
            </p>
          </div>
        </section>

      </div>
    </div>
  );
}

export default Dashboard;
