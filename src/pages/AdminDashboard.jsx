import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import AnalyticsCard from "../components/admin/AnalyticsCard";
import IssuesTable from "../components/admin/IssuesTable";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const AdminDashboard = () => {
  const { issues, participations, volunteers, feedbacks } = useContext(AppContext);
  const [showAddCard, setShowAddCard] = useState(false);

  // Data for the chart
  const categoryCounts = issues.reduce((acc, issue) => {
    acc[issue.category] = (acc[issue.category] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.keys(categoryCounts).map((key) => ({
    name: key,
    value: categoryCounts[key],
  }));

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Overview</h1>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <AnalyticsCard title="Total Reports" value={issues.length} />
        <AnalyticsCard title="Participants" value={participations.length} />
        <AnalyticsCard title="Volunteers" value={volunteers.length} />
      </div>
      {/* Feedback summary */}
      <div className="bg-white p-6 rounded-lg shadow-md mt-8">
        <h2 className="text-2xl font-semibold mb-2">Recent Feedback</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          {feedbacks.slice(-6).reverse().map((f) => (
            <li key={f.id} className="border rounded-md p-3">
              <span className="font-medium">{f.name}</span>: {f.message}
            </li>
          ))}
        </ul>
      </div>

      {/* Floating add card button */}
      <button
        type="button"
        onClick={() => setShowAddCard(true)}
        className="fixed bottom-6 right-6 h-12 w-12 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-2xl shadow-lg">
        +
      </button>

      {/* Add Card modal (mock) */}
      {showAddCard && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6">
            <h3 className="text-xl font-semibold mb-4">Add Program Card</h3>
            <div className="grid grid-cols-1 gap-3">
              <select className="border rounded-md px-3 py-2">
                <option>Social Impact</option>
                <option>Sustainability</option>
                <option>Community Care</option>
              </select>
              <input className="border rounded-md px-3 py-2" placeholder="Headline" />
              <textarea className="border rounded-md px-3 py-2" rows="3" placeholder="Why / Description" />
            </div>
            <div className="mt-4 flex items-center justify-end gap-2">
              <button onClick={() => setShowAddCard(false)} className="px-4 py-2 rounded-md border">Cancel</button>
              <button onClick={() => setShowAddCard(false)} className="px-4 py-2 rounded-md bg-emerald-600 text-white">Save (mock)</button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content: Table and Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <IssuesTable issues={issues} />
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-4">Issues by Category</h2>
          <div className="w-full h-64 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  label>
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
