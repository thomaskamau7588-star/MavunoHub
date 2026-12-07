
import { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  onSnapshot,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { auth, db } from "../firebase/config";

function FarmPlanner() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    activity: "Planting",
    cropName: "",
    date: "",
    notes: "",
  });

  const activityTypes = [
    "Planting",
    "Watering",
    "Fertilizing",
    "Pest Control",
    "Weeding",
    "Harvesting",
    "Other",
  ];

  useEffect(() => {
    const user = auth.currentUser;

    if (!user) {
      setLoading(false);
      return;
    }

    const activitiesRef = collection(
      db,
      "users",
      user.uid,
      "farmPlanner"
    );

    const unsubscribe = onSnapshot(
      activitiesRef,
      (snapshot) => {
        const data = snapshot.docs.map((item) => ({
          id: item.id,
          ...item.data(),
        }));

        setActivities(data);
        setLoading(false);
      },
      (error) => {
        console.error("Error loading activities:", error);
        setError("Could not load your farm activities.");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const user = auth.currentUser;

    if (!user) {
      setError("Please log in to manage your farm activities.");
      return;
    }

    if (!formData.cropName.trim() || !formData.date) {
      setError("Please enter the crop name and activity date.");
      return;
    }

    try {
      const activitiesRef = collection(
        db,
        "users",
        user.uid,
        "farmPlanner"
      );

      if (editingId) {
        await updateDoc(
          doc(db, "users", user.uid, "farmPlanner", editingId),
          formData
        );
        setEditingId(null);
      } else {
        await addDoc(activitiesRef, {
          ...formData,
          status: "Pending",
          createdAt: serverTimestamp(),
        });
      }

      setFormData({
        activity: "Planting",
        cropName: "",
        date: "",
        notes: "",
      });
    } catch (error) {
      console.error("Error saving activity:", error);
      setError("Something went wrong. Please try again.");
    }
  };

  const handleEdit = (item) => {
    setFormData({
      activity: item.activity,
      cropName: item.cropName,
      date: item.date,
      notes: item.notes || "",
    });

    setEditingId(item.id);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleStatus = async (item) => {
    const user = auth.currentUser;

    if (!user) return;

    try {
      await updateDoc(
        doc(db, "users", user.uid, "farmPlanner", item.id),
        {
          status: item.status === "Completed" ? "Pending" : "Completed",
        }
      );
    } catch (error) {
      console.error("Error updating status:", error);
      setError("Could not update the activity status.");
    }
  };

  const handleDelete = async (id) => {
    const user = auth.currentUser;

    if (!user) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this activity?"
    );

    if (!confirmed) return;

    try {
      await deleteDoc(
        doc(db, "users", user.uid, "farmPlanner", id)
      );
    } catch (error) {
      console.error("Error deleting activity:", error);
      setError("Could not delete the activity.");
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData({
      activity: "Planting",
      cropName: "",
      date: "",
      notes: "",
    });
    setError("");
  };

  const sortedActivities = [...activities].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  const pendingCount = activities.filter(
    (item) => item.status === "Pending"
  ).length;

  const completedCount = activities.filter(
    (item) => item.status === "Completed"
  ).length;

  return (
    <div className="min-h-screen bg-[#F1F4F3] px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">

        {/* Page heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#176B70]">
            Farm Planner
          </h1>
          <p className="mt-2 text-gray-600">
            Plan your farm activities and keep track of important dates.
          </p>
        </div>

        {/* Activity summary */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Activities</p>
            <h2 className="mt-2 text-2xl font-bold text-[#176B70]">
              {activities.length}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Pending</p>
            <h2 className="mt-2 text-2xl font-bold text-orange-500">
              {pendingCount}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Completed</p>
            <h2 className="mt-2 text-2xl font-bold text-green-600">
              {completedCount}
            </h2>
          </div>
        </div>

        {/* Activity form */}
        <div className="mb-8 rounded-xl bg-white p-5 shadow-sm sm:p-7">
          <h2 className="mb-5 text-xl font-semibold text-[#293638]">
            {editingId ? "Edit Activity" : "Plan a Farm Activity"}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Activity
                </label>
                <select
                  name="activity"
                  value={formData.activity}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-[#176B70]"
                >
                  {activityTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Crop Name
                </label>
                <input
                  type="text"
                  name="cropName"
                  value={formData.cropName}
                  onChange={handleChange}
                  placeholder="e.g. Maize"
                  className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-[#176B70]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Activity Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-[#176B70]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Notes
                </label>
                <input
                  type="text"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Optional instructions"
                  className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-[#176B70]"
                />
              </div>
            </div>

            {error && (
              <p className="mt-4 text-sm text-red-600">{error}</p>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="submit"
                className="rounded-lg bg-[#176B70] px-6 py-3 font-medium text-white hover:bg-[#12565A]"
              >
                {editingId ? "Update Activity" : "Add Activity"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Planned activities */}
        <div className="rounded-xl bg-white p-5 shadow-sm sm:p-7">
          <h2 className="mb-5 text-xl font-semibold text-[#293638]">
            Your Planned Activities
          </h2>

          {loading ? (
            <p className="py-8 text-center text-gray-500">
              Loading your activities...
            </p>
          ) : sortedActivities.length === 0 ? (
            <p className="py-8 text-center text-gray-500">
              No activities planned yet. Add your first farm activity above.
            </p>
          ) : (
            <div className="space-y-4">
              {sortedActivities.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-gray-200 p-4"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="min-w-0">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-[#293638]">
                          {item.activity} - {item.cropName}
                        </h3>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            item.status === "Completed"
                              ? "bg-green-100 text-green-700"
                              : "bg-orange-100 text-orange-700"
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>

                      <p className="text-sm text-gray-600">
                        Date: {item.date}
                      </p>

                      {item.notes && (
                        <p className="mt-1 break-words text-sm text-gray-500">
                          Notes: {item.notes}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => toggleStatus(item)}
                        className="rounded-lg bg-green-100 px-3 py-2 text-sm font-medium text-green-700 hover:bg-green-200"
                      >
                        {item.status === "Completed"
                          ? "Mark Pending"
                          : "Complete"}
                      </button>

                      <button
                        onClick={() => handleEdit(item)}
                        className="rounded-lg bg-blue-100 px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-200"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(item.id)}
                        className="rounded-lg bg-red-100 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-200"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default FarmPlanner;
