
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
      <div className="flex min-h-[60vh] items-center justify-center bg-[#F1F4F3] px-4 text-center text-[#293638]">
        Loading farm details...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-[#F1F4F3] px-4 py-10 text-center">
        <p className="mb-5 text-sm text-red-600 sm:text-base">
          {error}
        </p>

        <Link
          to="/my-farm"
          className="rounded-lg bg-[#176B70] px-5 py-3 font-semibold text-white hover:bg-[#12575b]"
        >
          Back to My Farm
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F1F4F3] px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-4xl">

        <Link
          to="/my-farm"
          className="text-sm font-semibold text-[#176B70] hover:underline sm:text-base"
        >
          Back to My Farm
        </Link>

        <div className="mt-5 rounded-xl bg-white p-5 shadow-sm sm:mt-6 sm:p-8">

          <h1 className="text-2xl font-bold text-[#176B70] sm:text-3xl">
            {crop.cropName} Details
          </h1>

          <p className="mt-2 text-sm text-gray-600 sm:text-base">
            View information about this crop on your farm.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5">

            <div className="rounded-lg bg-[#F1F4F3] p-4 sm:p-5">
              <p className="text-sm text-gray-500">
                Crop Name
              </p>
              <p className="mt-2 break-words text-lg font-semibold text-[#293638] sm:text-xl">
                {crop.cropName}
              </p>
            </div>

            <div className="rounded-lg bg-[#F1F4F3] p-4 sm:p-5">
              <p className="text-sm text-gray-500">
                Planting Date
              </p>
              <p className="mt-2 text-lg font-semibold text-[#293638] sm:text-xl">
                {crop.plantingDate}
              </p>
            </div>

            <div className="rounded-lg bg-[#F1F4F3] p-4 sm:p-5">
              <p className="text-sm text-gray-500">
                Farm Size
              </p>
              <p className="mt-2 text-lg font-semibold text-[#293638] sm:text-xl">
                {crop.farmSize} acres
              </p>
            </div>

            <div className="rounded-lg bg-[#F1F4F3] p-4 sm:p-5">
              <p className="text-sm text-gray-500">
                Days Since Planting
              </p>
              <p className="mt-2 text-lg font-semibold text-[#293638] sm:text-xl">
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
