import React, { useState } from "react";

const activities = [
  {
    id: 1,
    headline: "🌿 Peaceful Green Protest: Voice for Nature 🌏",
    date: "Nov 25, 2025",
    time: "9:00 AM - 1:00 PM",
    venue: "Central City Park / Town Square",
    partners: ["Environmental NGO Logo", "Your Org Logo"],
    cta: "Tap to Register for Protest!",
    why:
      "Peaceful protests amplify environmental concerns, urging policymakers to prioritize sustainability.",
    requirements: [
      "Must be peaceful, non-violent, and respectful",
      "Recommended Age: 16+ years",
      "Bring: Reusable Water Bottle, Placards, Cloth Banner",
      "Campaign Focus: Air & Water Pollution Control, Ban on Single-use Plastics, Climate Education, Wildlife Conservation",
    ],
    tips: ["Avoid littering", "Stay hydrated", "Use eco-friendly signs and slogans"],
  },
  {
    id: 3,
    headline: "🌸 Sacred Flowers, Sustainable Future 🌊",
    date: "Jan 12 – Jan 14, 2026",
    time: "8:00 AM - 6:00 PM",
    venue: "City Temples, Riverbank Drop Zones",
    partners: ["Temple Committee Logo", "Eco Startup Logo", "Your Org Logo"],
    cta: "Tap to Volunteer or Locate Drop Point!",
    why:
      "Temple flowers often end up in rivers; recycling them protects water bodies and supports circular economy startups.",
    requirements: [
      "Resident or local volunteer",
      "Collection Points: Local Temples & Ghats",
      "Allowed: Fresh/used temple flowers only (no plastic covers)",
      "Process: Convert floral waste into compost, dyes & incense sticks",
    ],
    tips: ["Use gloves", "Carry bio-bags", "Segregate flowers from other offerings"],
  },
  {
    id: 4,
    headline: "🌳 Plant a Tree, Grow a Future 🌤️",
    date: "Feb 10, 2026",
    time: "8:30 AM - 12:30 PM",
    venue: "City Park, School Grounds, Highway Sides",
    partners: ["Forest Dept. Logo", "Your Org Logo", "Local School Logo"],
    cta: "Tap to Adopt a Tree Now!",
    why:
      "Every planted tree absorbs ~20kg of CO₂ annually and supports biodiversity.",
    requirements: [
      "Open To: Individuals, Schools, Corporate Groups",
      "Plant Types: Native and fruit-bearing species only",
      "Must Bring: Gardening gloves, water bottle",
      "Monitoring: QR-tagged trees for growth tracking & care reminders",
    ],
    tips: ["Dig deep & water roots", "Use compost", "Commit to monthly maintenance"],
  },
  {
    id: 5,
    headline: "🧹 Clean City, Green Tomorrow ♻️",
    date: "March 8, 2026",
    time: "7:30 AM - 11:00 AM",
    venue: "Beachfront / Market Area / Local Park",
    partners: ["Municipal Dept. Logo", "Your Org Logo"],
    cta: "Tap to Join the Cleanliness Mission!",
    why:
      "Regular citizen-led cleanups reduce pollution, improve civic health, and build community pride.",
    requirements: [
      "Must Be: Physically fit for outdoor activity",
      "Bring: Gloves, Trash Bags, Reusable Water Bottle",
      "Priority Zones: High litter & waste hotspots",
      "Goal: Collect & segregate at least 500kg of waste in 4 hours",
    ],
    tips: ["Wear masks", "Avoid sharp items", "Maintain distance from waste trucks"],
  },
];

const ActivityCard = ({ activity }) => {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl border border-green-100 transition-all hover:-translate-y-0.5 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 border-r border-green-100">
          <h3 className="text-xl font-bold text-green-800 mb-4">{activity.headline}</h3>

          <div className="space-y-3 mb-4">
            {activity.date && (
              <div className="flex items-center gap-2">
                <span className="text-green-600 font-semibold">📅 DATE:</span>
                <span className="text-lg font-bold text-gray-800">{activity.date}</span>
              </div>
            )}
            {activity.time && (
              <div className="flex items-center gap-2">
                <span className="text-green-600 font-semibold">🕐 TIME:</span>
                <span className="text-gray-700">{activity.time}</span>
              </div>
            )}
            {activity.venue && (
              <div className="flex items-center gap-2">
                <span className="text-green-600 font-semibold">📍 VENUE:</span>
                <span className="text-gray-700">{activity.venue}</span>
              </div>
            )}
          </div>

          {activity.partners?.length > 0 && (
            <div className="mb-4">
              <span className="text-green-600 font-semibold">🤝 Partners:</span>
              <div className="flex flex-wrap gap-2 mt-1">
                {activity.partners.map((partner, idx) => (
                  <span key={idx} className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm">
                    {partner}
                  </span>
                ))}
              </div>
            </div>
          )}

          {!open && (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors mb-4">
              {activity.cta}
            </button>
          )}

          <div className="bg-green-100 rounded-lg p-3">
            <h4 className="font-semibold text-green-800 mb-2">Why Participate?</h4>
            <p className="text-sm text-green-700">{activity.why}</p>
          </div>

          <div className={`transition-all duration-300 ease-out overflow-hidden ${open ? "max-h-[600px] opacity-100 mt-4" : "max-h-0 opacity-0"}`}>
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-3 bg-white rounded-lg p-4 border border-green-200">
                <h5 className="font-semibold text-green-800 mb-3">Volunteer / Register</h5>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input type="text" name="name" value={form.name} onChange={handleChange} required className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="Your Name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone number</label>
                  <input type="tel" name="phone" value={form.phone} onChange={handleChange} required className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="e.g., 9876543210" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email ID</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} required className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="you@example.com" />
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <button type="submit" className="inline-flex justify-center items-center rounded-md bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 transition">Submit</button>
                  <button type="button" onClick={() => setOpen(false)} className="inline-flex justify-center items-center rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium px-4 py-2 transition">Cancel</button>
                </div>
              </form>
            ) : (
              <div className="rounded-md bg-green-50 border border-green-200 p-4 text-green-800 text-sm">Thank you! We will contact you soon.</div>
            )}
          </div>
        </div>

        <div className="p-6">
          <h4 className="font-bold text-gray-800 mb-4 text-lg">Participant Details</h4>
          <div className="space-y-4">
            <div>
              <h5 className="font-semibold text-gray-700 mb-2">Checklist:</h5>
              <ul className="space-y-1">
                {activity.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-green-500 mt-0.5">✓</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="font-semibold text-gray-700 mb-2">Tips:</h5>
              <ul className="space-y-1">
                {activity.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-blue-500 mt-0.5">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Sustainability = () => {
  return (
    <div className="container mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">🌱 Sustainability Initiatives</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">Participate in data-driven sustainability programs, peaceful awareness campaigns, and on-ground actions that improve our city's environment.</p>
      </div>
      <div className="space-y-6">
        {activities.map((activity) => (
          <ActivityCard key={activity.id} activity={activity} />
        ))}
      </div>
    </div>
  );
};

export default Sustainability;
