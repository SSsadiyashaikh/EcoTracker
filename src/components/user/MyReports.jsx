import React, { useContext } from "react";
import { AppContext } from "../../context/AppContext";

const MyReports = () => {
  const { issues } = useContext(AppContext);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-4">My Submitted Reports</h2>
      <div className="space-y-4">
        {issues.map((issue) => (
          <div key={issue.id} className="border-b pb-2">
            <h3 className="font-semibold">{issue.title}</h3>
            <p className="text-sm text-gray-600">
              Category: {issue.category} | Status:{" "}
              <span className="font-medium">{issue.status}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyReports;
