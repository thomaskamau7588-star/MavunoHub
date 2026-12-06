
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { auth, db } from "../firebase/config";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  updateDoc,
} from "firebase/firestore";

function MyFarm() {
  const [crops, setCrops] = useState([]);
  const [cropName, setCropName] = useState("");
  const [plantingDate, setPlantingDate] = useState("");
  const [farmSize, setFarmSize] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const user = auth.currentUser;

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    const cropsRef = collection(db, "users", user.uid, "myFarm");

    const unsubscribe = onSnapshot(
      cropsRef,
      (snapshot) => {
        setCrops(
          snapshot.docs.map((item) => ({
            id: item.id,
            ...item.data(),
          }))
        );
        setLoading(false);
      },
      () => {
        setError("Unable to load your farm records.");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!cropName.trim() || !plantingDate || !farmSize) {
      setError("Please fill in all fields.");
      return;
    }

    if (Number(farmSize) <= 0) {
      setError("Farm size must be greater than zero.");
      return;
    }

    try {
      const cropsRef = collection(db, "users", user.uid, "myFarm");

      const cropData = {
        cropName: cropName.trim(),
        plantingDate,
        farmSize: Number(farmSize),
      };

      if (editingId) {
        await updateDoc(
          doc(db, "users", user.uid, "myFarm", editingId),
          cropData
        );
        setEditingId(null);
      } else {
        await addDoc(cropsRef, cropData);
      }

      setCropName("");
      setPlantingDate("");
      setFarmSize("");
    } catch {
      setError("Unable to save your crop. Please try again.");
    }
  };

  const handleEdit = (crop) => {
    setCropName(crop.cropName);
    setPlantingDate(crop.plantingDate);
    setFarmSize(String(crop.farmSize));
    setEditingId(crop.id);
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this crop?"
    );

    if (!confirmed) return;

    try {
      await deleteDoc(doc(db, "users", user.uid, "myFarm", id));
    } catch {
      setError("Unable to delete this crop.");
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setCropName("");
    setPlantingDate("");
    setFarmSize("");
    setError("");
  };

  return (
    <div className="min-h-screen bg-[#F1F4F3] px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-6xl">

        <h1 className="text-2xl font-bold text-[#176B70] sm:text-3xl">
          My Farm
        </h1>

        <p className="mt-2 text-sm text-[#293638] sm:text-base">
          Keep track of the crops growing on your farm.
        </p>

        {/* Add or Edit Crop Form */}
        <div className="mt-6 rounded-xl bg-white p-4 shadow-sm sm:mt-8 sm:p-6">
          <h2 className="mb-5 text-lg font-bold text-[#293638] sm:text-xl">
            {editingId ? "Edit Crop" : "Add a Crop"}
          </h2>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

            <div>
              <label className="mb-2 block text-sm font-medium">
                Crop Name
              </label>
              <input
                type="text"
                value={cropName}
                onChange={(e) => setCropName(e.target.value)}
                placeholder="e.g. Maize"
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Planting Date
              </label>
              <input
                type="date"
                value={plantingDate}
                onChange={(e) => setPlantingDate(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Farm Size (acres)
              </label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={farmSize}
                onChange={(e) => setFarmSize(e.target.value)}
                placeholder="e.g. 0.5"
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
              />
            </div>

            <div className="flex flex-wrap gap-3 sm:col-span-2 lg:col-span-3">
              <button
                type="submit"
                className="rounded-lg bg-[#176B70] px-5 py-3 text-sm font-semibold text-white hover:bg-[#12575b] sm:px-6"
              >
                {editingId ? "Update Crop" : "Add Crop"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="rounded-lg bg-gray-200 px-5 py-3 text-sm font-semibold text-[#293638] sm:px-6"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          {error && (
            <p className="mt-4 text-sm text-red-600">{error}</p>
          )}
        </div>

        {/* Planted Crops */}
        <div className="mt-8">
          <h2 className="mb-5 text-lg font-bold text-[#293638] sm:text-xl">
            My Planted Crops
          </h2>

          {loading ? (
            <p>Loading your farm records...</p>
          ) : crops.length === 0 ? (
            <div className="rounded-xl bg-white p-6 text-center shadow-sm sm:p-8">
              <p className="text-gray-600">
                You haven't added any crops yet.
              </p>
            </div>
          ) : (
            <>
              {/* Mobile Crop Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
                {crops.map((crop) => (
                  <div
                    key={crop.id}
                    className="rounded-xl bg-white p-4 shadow-sm"
                  >
                    <h3 className="text-lg font-bold text-[#176B70]">
                      {crop.cropName}
                    </h3>

                    <p className="mt-3 text-sm text-gray-600">
                      Planting Date: {crop.plantingDate}
                    </p>

                    <p className="mt-2 text-sm text-gray-600">
                      Farm Size: {crop.farmSize} acres
                    </p>

                    <div className="mt-4 flex flex-wrap gap-4 border-t pt-4 text-sm">
                      <Link
                        to={`/my-farm/${crop.id}`}
                        className="font-semibold text-[#176B70]"
                      >
                        View Details
                      </Link>

                      <button
                        onClick={() => handleEdit(crop)}
                        className="font-semibold text-[#176B70]"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(crop.id)}
                        className="font-semibold text-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Crop Table */}
              <div className="hidden overflow-x-auto rounded-xl bg-white shadow-sm lg:block">
                <table className="w-full text-left">
                  <thead className="bg-[#176B70] text-white">
                    <tr>
                      <th className="p-4">Crop</th>
                      <th className="p-4">Planting Date</th>
                      <th className="p-4">Farm Size</th>
                      <th className="p-4">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {crops.map((crop) => (
                      <tr key={crop.id} className="border-b">
                        <td className="p-4 font-medium">
                          {crop.cropName}
                        </td>
                        <td className="p-4">{crop.plantingDate}</td>
                        <td className="p-4">{crop.farmSize} acres</td>
                        <td className="p-4">
                          <div className="flex flex-wrap gap-3">
                            <Link
                              to={`/my-farm/${crop.id}`}
                              className="font-semibold text-[#176B70]"
                            >
                              View Details
                            </Link>

                            <button
                              onClick={() => handleEdit(crop)}
                              className="font-semibold text-[#176B70]"
                            >
                              Edit
                            </button>

                            <button
                              onClick={() => handleDelete(crop.id)}
                              className="font-semibold text-red-600"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
}

export default MyFarm;

