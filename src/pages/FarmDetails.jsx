
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { auth, db } from "../firebase/config";
import { doc, getDoc } from "firebase/firestore";

function FarmDetails() {
  const { farmId } = useParams();

  const [crop, setCrop] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCrop = async () => {
      const user = auth.currentUser;

      if (!user) {
        setError("Please log in to view your farm details.");
        setLoading(false);
        return;
      }

      try {
        const cropRef = doc(db, "users", user.uid, "myFarm", farmId);
        const cropSnapshot = await getDoc(cropRef);

        if (cropSnapshot.exists()) {
          setCrop(cropSnapshot.data());
        } else {
          setError("Farm record not found.");
        }
      } catch {
        setError("Unable to load farm details.");
      } finally {
        setLoading(false);
      }
    };

    fetchCrop();
  }, [farmId]);

  const daysSincePlanting = crop
    ? Math.max(
        0,
        Math.floor(
          (new Date() - new Date(`${crop.plantingDate}T00:00:00`)) /
            (1000 * 60 * 60 * 24)
        )
      )
    : 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F1F4F3] p-10">
        Loading farm details...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#F1F4F3] p-10">
        <p className="mb-5 text-red-600">{error}</p>
        <Link to="/my-farm" className="font-semibold text-[#176B70]">
          Back to My Farm
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F1F4F3] px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/my-farm"
          className="font-semibold text-[#176B70] hover:underline"
        >
          Back to My Farm
        </Link>

        <div className="mt-6 rounded-xl bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-bold text-[#176B70]">
            {crop.cropName} Details
          </h1>

          <p className="mt-2 text-gray-600">
            View information about this crop on your farm.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="rounded-lg bg-[#F1F4F3] p-5">
              <p className="text-sm text-gray-500">Crop Name</p>
              <p className="mt-2 text-xl font-semibold text-[#293638]">
                {crop.cropName}
              </p>
            </div>

            <div className="rounded-lg bg-[#F1F4F3] p-5">
              <p className="text-sm text-gray-500">Planting Date</p>
              <p className="mt-2 text-xl font-semibold text-[#293638]">
                {crop.plantingDate}
              </p>
            </div>

            <div className="rounded-lg bg-[#F1F4F3] p-5">
              <p className="text-sm text-gray-500">Farm Size</p>
              <p className="mt-2 text-xl font-semibold text-[#293638]">
                {crop.farmSize} acres
              </p>
            </div>

            <div className="rounded-lg bg-[#F1F4F3] p-5">
              <p className="text-sm text-gray-500">Days Since Planting</p>
              <p className="mt-2 text-xl font-semibold text-[#293638]">
                {daysSincePlanting} days
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FarmDetails;
