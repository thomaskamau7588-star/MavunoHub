
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase/config";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      if (
        error.code === "auth/invalid-credential" ||
        error.code === "auth/user-not-found" ||
        error.code === "auth/wrong-password"
      ) {
        setError("Incorrect email or password.");
      } else {
        setError("Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F1F4F3] px-4 py-8 sm:px-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-lg sm:p-8">

        <div className="mb-7 text-center sm:mb-8">
          <h1 className="text-2xl font-bold text-[#176B70] sm:text-3xl">
            MavunoHub
          </h1>

          <p className="mt-2 text-sm text-[#293638] sm:text-base">
            Growing smarter, harvesting better.
          </p>
        </div>

        <h2 className="mb-2 text-xl font-semibold text-[#293638] sm:text-2xl">
          Welcome Back
        </h2>

        <p className="mb-6 text-sm text-gray-500 sm:text-base">
          Log in to access your farming dashboard.
        </p>

        <form onSubmit={handleLogin}>

          <div className="mb-5">
            <label className="mb-2 block text-sm font-medium text-[#293638] sm:text-base">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#176B70] focus:ring-1 focus:ring-[#176B70] sm:text-base"
            />
          </div>

          <div className="mb-5">
            <label className="mb-2 block text-sm font-medium text-[#293638] sm:text-base">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#176B70] focus:ring-1 focus:ring-[#176B70] sm:text-base"
            />
          </div>

          {error && (
            <p className="mb-4 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#176B70] py-3 text-sm font-semibold text-white transition hover:bg-[#12565A] disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="mt-6 text-center text-sm text-[#293638]">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="font-semibold text-[#E87961] hover:underline"
          >
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
