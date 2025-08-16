// Dashboard.js
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { useLocation } from "react-router-dom";

const Dashboard = () => {
  const location = useLocation();
  const uniqueId = location.state?.uniqueId;
  const websiteName = "HealthConnect";

  return (
    <div className="h-screen w-screen flex flex-col bg-gray-100 font-sans">
      {/* Navbar */}
      <Navbar websiteName={websiteName} uniqueId={uniqueId} />

      {/* Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Dashboard</h2>
            {uniqueId ? (
              <p className="text-xl text-gray-600">
                Welcome to your dashboard,{" "}
                <span className="font-semibold text-gray-900">{uniqueId}</span>!
              </p>
            ) : (
              <p className="text-xl text-gray-600">
                Welcome to your dashboard! (Unique ID not found)
              </p>
            )}
            <p className="text-gray-500 mt-4">
              This is your personalized dashboard content.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
