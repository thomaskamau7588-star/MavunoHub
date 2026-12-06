
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import CropLibrary from "./pages/CropLibrary.jsx";
import CropDetails from "./pages/CropDetails.jsx";
import MyFarm from "./pages/MyFarm.jsx";
import FarmDetails from "./pages/FarmDetails.jsx";
import Weather from "./pages/Weather.jsx";

import ProtectedRoute from "./components/ProtectedRoute.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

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

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default App;
