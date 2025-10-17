import React, { useContext } from "react";
import ReportForm from "../components/user/ReportForm";
import MyReports from "../components/user/MyReports";
import { AppContext } from "../context/AppContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const UserDashboard = () => {
  const { participations, feedbacks } = useContext(AppContext);

  const byMonth = participations.reduce((acc, p) => {
    const m = (p.date || "").slice(0, 7);
    acc[m] = (acc[m] || 0) + 1;
    return acc;
  }, {});
  const chartData = Object.entries(byMonth).map(([month, count]) => ({ month, count }));

  const nextEvent = participations
    .map((p) => ({ ...p, ts: new Date(p.date).getTime() }))
    .filter((p) => p.ts > Date.now())
    .sort((a, b) => a.ts - b.ts)[0];
  const daysLeft = nextEvent ? Math.ceil((nextEvent.ts - Date.now()) / (1000 * 60 * 60 * 24)) : null;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">User Dashboard</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <ReportForm />
          <MyReports />
        </div>
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-3">Participation Timeline</h2>
            <div className="w-full h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="month" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-2">Upcoming</h2>
            {nextEvent ? (
              <p className="text-gray-700 text-sm">{nextEvent.event} — {daysLeft} days left</p>
            ) : (
              <p className="text-gray-500 text-sm">No upcoming events</p>
            )}
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-2">Feedback History</h2>
            <ul className="space-y-2 text-sm">
              {feedbacks.map((f) => (
                <li key={f.id} className="border-b pb-1">
                  <span className="font-medium">{f.name}</span> — {f.message}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
