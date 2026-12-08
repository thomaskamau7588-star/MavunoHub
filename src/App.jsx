
import { Routes, Route, Navigate } from "react-router-dom";

import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import CropLibrary from "./pages/CropLibrary.jsx";
import CropDetails from "./pages/CropDetails.jsx";
import MyFarm from "./pages/MyFarm.jsx";
import FarmDetails from "./pages/FarmDetails.jsx";
import Weather from "./pages/Weather.jsx";
import MarketWatch from "./pages/MarketWatch.jsx";
import FarmPlanner from "./pages/FarmPlanner.jsx";
import FarmBudget from "./pages/FarmBudget.jsx";
import ComingSoon from "./pages/ComingSoon.jsx";

import ProtectedRoute from "./components/ProtectedRoute.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/crops"
        element={
          <ProtectedRoute>
            <CropLibrary />
          </ProtectedRoute>
        }
      />

      <Route
        path="/crops/:cropName"
        element={
          <ProtectedRoute>
            <CropDetails />
          </ProtectedRoute>
        }
      />

      <Route
        path="/my-farm"
        element={
          <ProtectedRoute>
            <MyFarm />
          </ProtectedRoute>
        }
      />

      <Route
        path="/my-farm/:farmId"
        element={
          <ProtectedRoute>
            <FarmDetails />
          </ProtectedRoute>
        }
      />

      <Route
        path="/weather"
        element={
          <ProtectedRoute>
            <Weather />
          </ProtectedRoute>
        }
      />

      <Route
        path="/market-watch"
        element={
          <ProtectedRoute>
            <MarketWatch />
          </ProtectedRoute>
        }
      />

      <Route
        path="/farm-planner"
        element={
          <ProtectedRoute>
            <FarmPlanner />
          </ProtectedRoute>
        }
      />

      <Route
        path="/farm-budget"
        element={
          <ProtectedRoute>
            <FarmBudget />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ComingSoon title="My Profile" />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
