import React from "react";
import ReportForm from "../components/user/ReportForm";

const Report = () => {
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Report an Issue</h1>
      <ReportForm />
    </div>
  );
};

export default Report;
