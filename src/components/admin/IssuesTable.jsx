import React, { useContext } from "react";
import { AppContext } from "../../context/AppContext";

const IssuesTable = () => {
  const { issues, updateIssueStatus } = useContext(AppContext);

  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-4">All Reported Issues</h2>

      {/* Desktop Table - Hidden on Mobile */}
      <div className="overflow-x-auto hidden md:block">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3">Title</th>
              <th className="p-3">Category</th>
              <th className="p-3">Date</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {issues.map((issue) => (
              <tr key={issue.id} className="border-b">
                <td className="p-3">{issue.title}</td>
                <td className="p-3">{issue.category}</td>
                <td className="p-3">{issue.date}</td>
                <td className="p-3 font-medium">{issue.status}</td>
                <td className="p-3">
                  <select
                    onChange={(e) =>
                      updateIssueStatus(issue.id, e.target.value)
                    }
                    value={issue.status}
                    className="p-1 border border-gray-300 rounded-md">
                    <option>Reported</option>
                    <option>In Progress</option>
                    <option>Resolved</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card Layout - Hidden on Medium and Up */}
      <div className="md:hidden space-y-4">
        {issues.map((issue) => (
          <div key={issue.id} className="bg-gray-50 border rounded-lg p-4">
            <h3 className="font-bold text-lg mb-2">{issue.title}</h3>
            <p>
              <span className="font-semibold">Category:</span> {issue.category}
            </p>
            <p>
              <span className="font-semibold">Date:</span> {issue.date}
            </p>
            <p>
              <span className="font-semibold">Status:</span> {issue.status}
            </p>
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700">
                Change Status
              </label>
              <select
                onChange={(e) => updateIssueStatus(issue.id, e.target.value)}
                value={issue.status}
                className="mt-1 block w-full p-2 border border-gray-300 rounded-md">
                <option>Reported</option>
                <option>In Progress</option>
                <option>Resolved</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IssuesTable;
