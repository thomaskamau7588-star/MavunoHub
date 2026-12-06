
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
    <div className="min-h-screen bg-[#F1F4F3] px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold text-[#176B70]">
          My Farm
        </h1>

        <p className="mt-2 text-[#293638]">
          Keep track of the crops growing on your farm.
        </p>

        <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold text-[#293638]">
            {editingId ? "Edit Crop" : "Add a Crop"}
          </h2>

          <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="mb-2 block font-medium">Crop Name</label>
              <input
                type="text"
                value={cropName}
                onChange={(e) => setCropName(e.target.value)}
                placeholder="e.g. Maize"
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">Planting Date</label>
              <input
                type="date"
                value={plantingDate}
                onChange={(e) => setPlantingDate(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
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

            <div className="flex flex-wrap gap-3 md:col-span-3">
              <button
                type="submit"
                className="rounded-lg bg-[#176B70] px-6 py-3 font-semibold text-white hover:bg-[#12575b]"
              >
                {editingId ? "Update Crop" : "Add Crop"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="rounded-lg bg-gray-200 px-6 py-3 font-semibold text-[#293638]"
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

        <div className="mt-8">
          <h2 className="mb-5 text-xl font-bold text-[#293638]">
            My Planted Crops
          </h2>

          {loading ? (
            <p>Loading your farm records...</p>
          ) : crops.length === 0 ? (
            <div className="rounded-xl bg-white p-8 text-center shadow-sm">
              <p className="text-gray-600">
                You haven't added any crops yet.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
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
                      <td className="p-4 font-medium">{crop.cropName}</td>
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
          )}
        </div>
      </div>
    </div>
  );
}

export default MyFarm;
