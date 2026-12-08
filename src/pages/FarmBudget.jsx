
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

function FarmBudget() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    recordType: "Expense",
    category: "Seeds",
    description: "",
    amount: "",
    date: "",
  });

  const expenseCategories = [
    "Seeds",
    "Fertilizer",
    "Labour",
    "Transport",
    "Equipment",
    "Pesticides",
    "Water",
    "Other",
  ];

  const incomeCategories = [
    "Crop Sales",
    "Livestock Sales",
    "Other",
  ];

  // Load the farmer's financial records
  useEffect(() => {
    const user = auth.currentUser;

    if (!user) {
      setLoading(false);
      setError("Please log in to view your farm budget.");
      return;
    }

    const recordsRef = collection(
      db,
      "users",
      user.uid,
      "farmBudget"
    );

    const unsubscribe = onSnapshot(
      recordsRef,
      (snapshot) => {
        const data = snapshot.docs.map((item) => ({
          id: item.id,
          ...item.data(),
        }));

        setRecords(data);
        setLoading(false);
      },
      (error) => {
        console.error("Error loading budget:", error);
        setError("Could not load your financial records.");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "recordType"
        ? {
            category: value === "Expense" ? "Seeds" : "Crop Sales",
          }
        : {}),
    }));
  };

  // Add or update a financial record
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const user = auth.currentUser;

    if (!user) {
      setError("Please log in to manage your farm budget.");
      return;
    }

    if (!formData.description.trim() || !formData.date) {
      setError("Please complete all required fields.");
      return;
    }

    const amount = Number(formData.amount);

    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Please enter a valid amount greater than zero.");
      return;
    }

    try {
      const recordsRef = collection(
        db,
        "users",
        user.uid,
        "farmBudget"
      );

      const recordData = {
        ...formData,
        description: formData.description.trim(),
        amount,
      };

      if (editingId) {
        await updateDoc(
          doc(db, "users", user.uid, "farmBudget", editingId),
          recordData
        );

        setEditingId(null);
      } else {
        await addDoc(recordsRef, {
          ...recordData,
          createdAt: serverTimestamp(),
        });
      }

      setFormData({
        recordType: "Expense",
        category: "Seeds",
        description: "",
        amount: "",
        date: "",
      });
    } catch (error) {
      console.error("Error saving budget record:", error);
      setError("Could not save your record. Please try again.");
    }
  };

  // Edit a financial record
  const handleEdit = (record) => {
    setFormData({
      recordType: record.recordType,
      category: record.category,
      description: record.description,
      amount: String(record.amount),
      date: record.date,
    });

    setEditingId(record.id);
    setError("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete a financial record
  const handleDelete = async (id) => {
    const user = auth.currentUser;

    if (!user) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this financial record?"
    );

    if (!confirmed) return;

    try {
      await deleteDoc(
        doc(db, "users", user.uid, "farmBudget", id)
      );
    } catch (error) {
      console.error("Error deleting record:", error);
      setError("Could not delete the record.");
    }
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);

    setFormData({
      recordType: "Expense",
      category: "Seeds",
      description: "",
      amount: "",
      date: "",
    });

    setError("");
  };

  // Calculate totals
  const totalExpenses = records
    .filter((record) => record.recordType === "Expense")
    .reduce((total, record) => total + Number(record.amount || 0), 0);

  const totalIncome = records
    .filter((record) => record.recordType === "Income")
    .reduce((total, record) => total + Number(record.amount || 0), 0);

  const profit = totalIncome - totalExpenses;

  const sortedRecords = [...records].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  const formatMoney = (amount) =>
    `KSh ${amount.toLocaleString("en-KE", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  return (
    <div className="min-h-screen bg-[#F1F4F3] px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">

        {/* Page heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#176B70]">
            Farm Budget
          </h1>

          <p className="mt-2 text-gray-600">
            Track your farming expenses, income and overall profit.
          </p>
        </div>

        {/* Financial summary */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Expenses</p>
            <h2 className="mt-2 text-2xl font-bold text-red-600">
              {formatMoney(totalExpenses)}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Income</p>
            <h2 className="mt-2 text-2xl font-bold text-green-600">
              {formatMoney(totalIncome)}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              {profit >= 0 ? "Profit" : "Loss"}
            </p>

            <h2
              className={`mt-2 text-2xl font-bold ${
                profit >= 0 ? "text-[#176B70]" : "text-red-600"
              }`}
            >
              {formatMoney(Math.abs(profit))}
            </h2>
          </div>

        </div>

        {/* Add financial record form */}
        <div className="mb-8 rounded-xl bg-white p-5 shadow-sm sm:p-7">
          <h2 className="mb-5 text-xl font-semibold text-[#293638]">
            {editingId ? "Edit Financial Record" : "Add Financial Record"}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Record Type
                </label>

                <select
                  name="recordType"
                  value={formData.recordType}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-[#176B70]"
                >
                  <option value="Expense">Expense</option>
                  <option value="Income">Income</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Category
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-[#176B70]"
                >
                  {(formData.recordType === "Expense"
                    ? expenseCategories
                    : incomeCategories
                  ).map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Description
                </label>

                <input
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="e.g. Purchased maize seeds"
                  className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-[#176B70]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Amount (KSh)
                </label>

                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  placeholder="e.g. 2500"
                  min="0.01"
                  step="0.01"
                  className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-[#176B70]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Date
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

            </div>

            {error && (
              <p className="mt-4 text-sm text-red-600">{error}</p>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="submit"
                className="rounded-lg bg-[#176B70] px-6 py-3 font-medium text-white hover:bg-[#12565A]"
              >
                {editingId ? "Update Record" : "Add Record"}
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

        {/* Financial records */}
        <div className="rounded-xl bg-white p-5 shadow-sm sm:p-7">
          <h2 className="mb-5 text-xl font-semibold text-[#293638]">
            Financial Records
          </h2>

          {loading ? (
            <p className="py-8 text-center text-gray-500">
              Loading your financial records...
            </p>
          ) : sortedRecords.length === 0 ? (
            <p className="py-8 text-center text-gray-500">
              No financial records yet. Add your first record above.
            </p>
          ) : (
            <div className="space-y-4">
              {sortedRecords.map((record) => (
                <div
                  key={record.id}
                  className="rounded-lg border border-gray-200 p-4"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                    <div className="min-w-0">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-[#293638]">
                          {record.description}
                        </h3>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            record.recordType === "Income"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {record.recordType}
                        </span>
                      </div>

                      <p className="text-sm text-gray-600">
                        {record.category} | {record.date}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <p
                        className={`font-bold ${
                          record.recordType === "Income"
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {record.recordType === "Income" ? "+" : "-"}
                        {formatMoney(Number(record.amount || 0))}
                      </p>

                      <button
                        onClick={() => handleEdit(record)}
                        className="rounded-lg bg-blue-100 px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-200"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(record.id)}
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

export default FarmBudget;
