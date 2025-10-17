import React, { useState, useContext } from "react";
import { AppContext } from "../../context/AppContext";

const ReportForm = () => {
  const { addIssue } = useContext(AppContext);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Waste");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [address, setAddress] = useState("");
  const [description, setDescription] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [imageFile, setImageFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return;
    addIssue({
      title,
      category,
      date,
      time,
      address,
      description,
      email,
      phone,
      imageFileName: imageFile?.name || null,
    });
    setTitle("");
    setCategory("Waste");
    setDate("");
    setTime("");
    setAddress("");
    setDescription("");
    setEmail("");
    setPhone("");
    setImageFile(null);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
      <h2 className="text-2xl font-semibold mb-4">Report Social / Environmental Issue</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="dd-mm-yyyy"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <input
            type="text"
            placeholder="--:--"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <input
          type="text"
          placeholder="Address (street, area)"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <textarea
          rows="4"
          placeholder="Description (what happened)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="email"
            placeholder="Email (optional)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <input
            type="tel"
            placeholder="Phone number (optional)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Upload image (optional)</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files?.[0] || null)}
            className="block w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="submit"
            className="inline-flex justify-center items-center rounded-md bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2">
            Submit Report
          </button>
          <button
            type="button"
            onClick={() => {
              setTitle("");
              setCategory("Waste");
              setDate("");
              setTime("");
              setAddress("");
              setDescription("");
              setEmail("");
              setPhone("");
              setImageFile(null);
            }}
            className="inline-flex justify-center items-center rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium px-4 py-2">
            Reset
          </button>
        </div>

        <p className="text-xs text-gray-500">
          Example issues: pothole, illegal dumping, flood-prone spot, blocked drain.
        </p>
      </form>
    </div>
  );
};

export default ReportForm;
