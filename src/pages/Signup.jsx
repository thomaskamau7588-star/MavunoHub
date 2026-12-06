
import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { Link, useNavigate } from "react-router-dom";
import { auth, db } from "../firebase/config";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    county: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");

    if (Object.values(formData).some((value) => !value.trim())) {
      setError("Please fill in all fields.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must have at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      const user = userCredential.user;

      await updateProfile(user, {
        displayName: formData.fullName,
      });

      await setDoc(doc(db, "users", user.uid), {
        fullName: formData.fullName,
        email: formData.email,
        county: formData.county,
        createdAt: serverTimestamp(),
      });

      // Take the new farmer to the dashboard
      navigate("/dashboard", { replace: true });

    } catch (err) {
      if (err.code === "auth/email-already-in-use") {
        setError("This email is already registered.");
      } else {
        setError("Account creation failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F1F4F3] p-6">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md">

        <h1 className="text-3xl font-bold text-[#176B70] text-center">
          Create Account
        </h1>

        <p className="text-center text-[#293638] mt-2">
          Join MavunoHub and grow smarter.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">

          <div>
            <label className="block mb-2">Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              className="w-full border p-3 rounded-lg outline-none focus:border-[#176B70]"
            />
          </div>

          <div>
            <label className="block mb-2">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full border p-3 rounded-lg outline-none focus:border-[#176B70]"
            />
          </div>

          <div>
            <label className="block mb-2">County</label>
            <select
              name="county"
              value={formData.county}
              onChange={handleChange}
              required
              className="w-full border p-3 rounded-lg outline-none focus:border-[#176B70]"
            >
              <option value="">Select your county</option>
              {[
                "Baringo", "Bomet", "Bungoma", "Busia", "Elgeyo-Marakwet",
                "Embu", "Garissa", "Homa Bay", "Isiolo", "Kajiado",
                "Kakamega", "Kericho", "Kiambu", "Kilifi", "Kirinyaga",
                "Kisii", "Kisumu", "Kitui", "Kwale", "Laikipia",
                "Lamu", "Machakos", "Makueni", "Mandera", "Marsabit",
                "Meru", "Migori", "Mombasa", "Murang'a", "Nairobi",
                "Nakuru", "Nandi", "Narok", "Nyamira", "Nyandarua",
                "Nyeri", "Samburu", "Siaya", "Taita-Taveta", "Tana River",
                "Tharaka-Nithi", "Trans Nzoia", "Turkana", "Uasin Gishu",
                "Vihiga", "Wajir", "West Pokot",
              ].map((county) => (
                <option key={county} value={county}>
                  {county}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-2">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              required
              className="w-full border p-3 rounded-lg outline-none focus:border-[#176B70]"
            />
          </div>

          <div>
            <label className="block mb-2">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              required
              className="w-full border p-3 rounded-lg outline-none focus:border-[#176B70]"
            />
          </div>

          {error && (
            <p className="text-red-600 text-sm">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#176B70] text-white p-3 rounded-lg hover:bg-[#12565A] disabled:opacity-50"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        <p className="text-center mt-6 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-[#E87961] font-semibold">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Signup;
