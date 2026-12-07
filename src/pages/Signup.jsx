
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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !formData.fullName ||
      !formData.email ||
      !formData.county ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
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

      navigate("/dashboard", { replace: true });
    } catch (err) {
      console.error("Signup error:", err);

      if (err.code === "auth/email-already-in-use") {
        setError("This email is already registered.");
      } else if (err.code === "auth/invalid-email") {
        setError("Please enter a valid email address.");
      } else {
        setError("Registration failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F1F4F3] px-4 py-8 sm:px-6 sm:py-10">

      <div className="w-full max-w-md rounded-xl bg-white p-5 shadow-md sm:p-8">

        {/* MavunoHub Branding */}
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-[#176B70] sm:text-4xl">
            MavunoHub
          </h1>

          <p className="mt-2 text-sm text-[#293638]">
            Growing smarter, harvesting better.
          </p>
        </div>

        {/* Signup Heading */}
        <h2 className="mb-2 text-center text-xl font-bold text-[#293638] sm:text-2xl">
          Create Account
        </h2>

        <p className="mb-6 text-center text-sm text-gray-500 sm:text-base">
          Join MavunoHub and grow smarter.
        </p>

        {/* Error Message */}
        {error && (
          <p className="mb-4 rounded-md bg-red-100 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        {/* Signup Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="mb-1 block text-sm font-medium text-[#293638]">
              Full Name
            </label>

            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full rounded-md border border-gray-300 p-3 text-sm outline-none focus:border-[#176B70] sm:text-base"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-[#293638]">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full rounded-md border border-gray-300 p-3 text-sm outline-none focus:border-[#176B70] sm:text-base"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-[#293638]">
              County
            </label>

            <input
              type="text"
              name="county"
              value={formData.county}
              onChange={handleChange}
              placeholder="Enter your county"
              className="w-full rounded-md border border-gray-300 p-3 text-sm outline-none focus:border-[#176B70] sm:text-base"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-[#293638]">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              className="w-full rounded-md border border-gray-300 p-3 text-sm outline-none focus:border-[#176B70] sm:text-base"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-[#293638]">
              Confirm Password
            </label>

            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              className="w-full rounded-md border border-gray-300 p-3 text-sm outline-none focus:border-[#176B70] sm:text-base"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-[#176B70] py-3 text-sm font-semibold text-white transition hover:bg-[#12565A] disabled:opacity-60 sm:text-base"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>

        </form>

        {/* Login Link */}
        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-[#176B70] hover:underline"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Signup;
