
import { useEffect } from "react";
import { auth, db } from "./firebase/config";

function App() {
  useEffect(() => {
    console.log("Firebase Auth:", auth);
    console.log("Firestore Database:", db);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F1F4F3]">
      <div className="bg-white p-10 rounded-xl shadow-md text-center">
        <h1 className="text-3xl font-bold text-[#176B70]">
          MavunoHub
        </h1>

        <p className="mt-3 text-[#293638]">
          Firebase connection test
        </p>
      </div>
    </div>
  );
}

export default App;
