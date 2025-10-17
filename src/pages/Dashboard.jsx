import React from "react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Choose Dashboard
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
        <Link
          to="/dashboard/user"
          className="bg-white p-6 rounded-lg shadow-md border hover:shadow-lg transition flex flex-col items-center text-center">
          <span className="text-4xl mb-3">🧑‍💻</span>
          <h2 className="text-xl font-semibold text-green-700">
            User Dashboard
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Report issues and view submissions
          </p>
        </Link>
        <Link
          to="/dashboard/admin"
          className="bg-white p-6 rounded-lg shadow-md border hover:shadow-lg transition flex flex-col items-center text-center">
          <span className="text-4xl mb-3">🛠️</span>
          <h2 className="text-xl font-semibold text-green-700">
            Admin Dashboard
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Review, manage, and analyze reports
          </p>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
