
import { useEffect, useState } from "react";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { updateProfile } from "firebase/auth";
import { auth, db } from "../firebase/config";

function Profile() {
  const [formData, setFormData] = useState({
    fullName: "",
    county: "",
    email: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const user = auth.currentUser;

        if (!user) {
          setError("Please log in to view your profile.");
          return;
        }

        const userRef = doc(db, "users", user.uid);
        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {
          const data = userSnap.data();

          setFormData({
            fullName: data.fullName || user.displayName || "",
            county: data.county || "",
            email: user.email || "",
          });
        }
      } catch (err) {
        setError("Failed to load your profile.");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!formData.fullName.trim() || !formData.county.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      setSaving(true);

      const user = auth.currentUser;

      if (!user) {
        setError("Please log in again.");
        return;
      }

      const userRef = doc(db, "users", user.uid);

      await updateDoc(userRef, {
        fullName: formData.fullName.trim(),
        county: formData.county.trim(),
      });

      await updateProfile(user, {
        displayName: formData.fullName.trim(),
      });

      setMessage("Profile updated successfully!");
    } catch (err) {
      setError("Failed to update your profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-gray-600">Loading your profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F1F4F3] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-medium text-[#E87961]">
            ACCOUNT SETTINGS
          </p>

          <h1 className="text-3xl font-bold text-[#176B70]">
            My Profile
          </h1>

          <p className="mt-2 text-gray-600">
            View and manage your farmer account information.
          </p>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Full Name
              </label>

              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#176B70]"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Email Address
              </label>

              <input
                type="email"
                value={formData.email}
                disabled
                className="w-full rounded-lg border border-gray-200 bg-gray-100 px-4 py-3 text-gray-500"
              />

              <p className="mt-1 text-sm text-gray-500">
                Your registered email address cannot be changed here.
              </p>
            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                County
              </label>

              <input
                type="text"
                name="county"
                value={formData.county}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#176B70]"
                placeholder="Enter your county"
              />
            </div>

            {error && (
              <p className="text-sm text-red-600">{error}</p>
            )}

            {message && (
              <p className="text-sm text-green-700">{message}</p>
            )}

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-lg bg-[#176B70] px-6 py-3 font-semibold text-white transition hover:bg-[#12575B] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;
