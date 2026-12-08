
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
} from "firebase/firestore";
import { auth, db } from "../firebase/config";

function Dashboard() {
  const [farmer, setFarmer] = useState(null);
  const [crops, setCrops] = useState([]);
  const [activities, setActivities] = useState([]);
  const [budgetRecords, setBudgetRecords] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load farmer details and farming records from Firestore
  useEffect(() => {
    const user = auth.currentUser;

    if (!user) {
      setError("Please log in to view your dashboard.");
      setLoading(false);
      return;
    }

    const userRef = doc(db, "users", user.uid);

    // Load farmer profile
    getDoc(userRef)
      .then((userDoc) => {
        if (userDoc.exists()) {
          setFarmer(userDoc.data());
        } else {
          setError("Farmer profile could not be found.");
        }
      })
      .catch((err) => {
        console.error("Profile error:", err);
        setError("Unable to load your profile.");
      })
      .finally(() => {
        setLoading(false);
      });

    // Listen for crops in My Farm
    const unsubscribeCrops = onSnapshot(
      collection(db, "users", user.uid, "myFarm"),
      (snapshot) => {
        setCrops(
          snapshot.docs.map((item) => ({
            id: item.id,
            ...item.data(),
          }))
        );
      },
      (err) => {
        console.error("Crops error:", err);
        setError("Unable to load your farm crops.");
      }
    );

    // Listen for activities in Farm Planner
    const unsubscribeActivities = onSnapshot(
      collection(db, "users", user.uid, "farmPlanner"),
      (snapshot) => {
        setActivities(
          snapshot.docs.map((item) => ({
            id: item.id,
            ...item.data(),
          }))
        );
      },
      (err) => {
        console.error("Activities error:", err);
        setError("Unable to load farm activities.");
      }
    );

    // Listen for financial records in Farm Budget
    const unsubscribeBudget = onSnapshot(
      collection(db, "users", user.uid, "farmBudget"),
      (snapshot) => {
        setBudgetRecords(
          snapshot.docs.map((item) => ({
            id: item.id,
            ...item.data(),
          }))
        );
      },
      (err) => {
        console.error("Budget error:", err);
        setError("Unable to load farm budget records.");
      }
    );

    // Stop listening when the Dashboard is closed
    return () => {
      unsubscribeCrops();
      unsubscribeActivities();
      unsubscribeBudget();
    };
  }, []);

  // Calculate total expenses
  const totalExpenses = budgetRecords
    .filter((record) => record.recordType === "Expense")
    .reduce((total, record) => total + Number(record.amount || 0), 0);

  // Calculate total income
  const totalIncome = budgetRecords
    .filter((record) => record.recordType === "Income")
    .reduce((total, record) => total + Number(record.amount || 0), 0);

  // Sort activities by date, newest first
  const recentActivities = [...activities].sort((a, b) => {
    return (b.date || "").localeCompare(a.date || "");
  });

  const formatCurrency = (amount) =>
    `KSh ${amount.toLocaleString("en-KE")}`;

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
          <p className="mb-2 text-sm font-medium text-[#E87961]">
            FARMER DASHBOARD
          </p>

          <h1 className="text-3xl font-bold text-[#176B70]">
            Welcome back, {farmerName}!
          </h1>

          <p className="mt-2 text-gray-600">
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
              {crops.length}
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Crops being tracked
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm sm:p-6">
            <p className="text-sm text-gray-500">Farm Activities</p>
            <h3 className="mt-3 text-2xl font-bold text-[#176B70] sm:text-3xl">
              {activities.length}
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Activities recorded
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm sm:p-6">
            <p className="text-sm text-gray-500">Farm Expenses</p>
            <h3 className="mt-3 text-2xl font-bold text-[#176B70] sm:text-3xl">
              {formatCurrency(totalExpenses)}
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Total recorded expenses
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm sm:p-6">
            <p className="text-sm text-gray-500">Farm Income</p>
            <h3 className="mt-3 text-2xl font-bold text-[#176B70] sm:text-3xl">
              {formatCurrency(totalIncome)}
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

            <Link
              to="/crops"
              className="rounded-xl bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
            >
              <h3 className="font-bold text-[#176B70]">
                Explore Crops
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Discover crops and learn how to grow them.
              </p>
            </Link>

            <Link
              to="/my-farm"
              className="rounded-xl bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
            >
              <h3 className="font-bold text-[#176B70]">
                Manage My Farm
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Keep track of crops planted on your farm.
              </p>
            </Link>

            <Link
              to="/market-watch"
              className="rounded-xl bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
            >
              <h3 className="font-bold text-[#176B70]">
                Check Market Prices
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Explore agricultural market information.
              </p>
            </Link>

          </div>
        </section>

        {/* Recent activities */}
        <section className="rounded-xl bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-xl font-bold text-[#293638]">
            Recent Farm Activities
          </h2>

          {recentActivities.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-semibold text-[#293638]">
                No activities yet
              </p>

              <p className="mt-2 text-sm text-gray-500">
                Your recent farming activities will appear here.
              </p>

              <Link
                to="/farm-planner"
                className="mt-4 inline-block font-semibold text-[#176B70] hover:underline"
              >
                Add a farm activity
              </Link>
            </div>
          ) : (
            <div className="mt-5 divide-y divide-gray-100">
              {recentActivities.slice(0, 5).map((activity) => (
                <div
                  key={activity.id}
                  className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="font-semibold text-[#293638]">
                      {activity.activity || "Farm Activity"}
                      {activity.cropName && ` - ${activity.cropName}`}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {activity.date || "No date recorded"}
                    </p>
                  </div>

                  <span
                    className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${
                      activity.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {activity.status || "Pending"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

      </div>
    </div>
  );
}

export default Dashboard;
