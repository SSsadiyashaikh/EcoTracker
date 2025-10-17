import React, { createContext, useState } from "react";

// Mock data for demonstration
const initialIssues = [
  {
    id: 1,
    title: "Overflowing Bins on MG Road",
    category: "Waste",
    status: "Reported",
    date: "2025-10-15",
  },
  {
    id: 2,
    title: "Illegal Tree Felling near Park",
    category: "Deforestation",
    status: "In Progress",
    date: "2025-10-14",
  },
];

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [issues, setIssues] = useState(initialIssues);
  const [participations, setParticipations] = useState([
    { id: 1, event: "Cleanliness Drive", date: "2026-03-08", status: "Registered" },
    { id: 2, event: "Tree Plantation", date: "2026-02-10", status: "Attended" },
  ]);
  const [volunteers, setVolunteers] = useState([
    { id: 1, name: "Alex", phone: "9876543210", email: "alex@example.com", program: "Community Care" },
  ]);
  const [feedbacks, setFeedbacks] = useState([
    { id: 1, name: "Priya", email: "priya@example.com", message: "Loving the initiatives!", date: "2025-10-10" },
  ]);

  const addIssue = (issue) => {
    const newIssue = {
      ...issue,
      id: issues.length + 1,
      status: "Reported",
      date: new Date().toISOString().split("T")[0],
    };
    setIssues([...issues, newIssue]);
  };

  const addParticipation = (participation) => {
    const newPart = {
      id: participations.length + 1,
      ...participation,
    };
    setParticipations([...participations, newPart]);
  };

  const addVolunteer = (vol) => {
    const newVol = { id: volunteers.length + 1, ...vol };
    setVolunteers([...volunteers, newVol]);
  };

  const addFeedback = (fb) => {
    const newFb = {
      id: feedbacks.length + 1,
      date: new Date().toISOString().split("T")[0],
      ...fb,
    };
    setFeedbacks([...feedbacks, newFb]);
  };

  const updateIssueStatus = (id, status) => {
    setIssues(
      issues.map((issue) => (issue.id === id ? { ...issue, status } : issue))
    );
  };

  return (
    <AppContext.Provider
      value={{
        issues,
        addIssue,
        updateIssueStatus,
        participations,
        addParticipation,
        volunteers,
        addVolunteer,
        feedbacks,
        addFeedback,
      }}>
      {children}
    </AppContext.Provider>
  );
};
