import React from "react";

const AnalyticsCard = ({ title, value }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md text-center">
      <h3 className="text-gray-500 text-lg">{title}</h3>
      <p className="text-4xl font-bold text-green-700">{value}</p>
    </div>
  );
};

export default AnalyticsCard;
