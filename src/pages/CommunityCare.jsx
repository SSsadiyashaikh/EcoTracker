import React, { useState } from "react";

const activities = [
  {
    id: 1,
    headline: "🧼 Clean Community, Healthy Life! 🗑️",
    date: "May 10, 2026",
    time: "8:00 AM - 11:00 AM",
    venue: "Central Market Area & Surrounding Lanes",
    partners: ["Municipal Corporation Logo", "Your Org Logo"],
    cta: "Tap to Register Your Local Team!",
    why:
      "Reducing visible litter and improving local hygiene drastically cuts down on diseases and boosts community morale and local business.",
    requirements: [
      "Ready to spend ≥ 2 hours on activity",
      "Wear comfortable clothes & closed-toe shoes",
      "Resources Provided: Gloves, Trash Bags, Water",
      "Safety: Basic First-Aid kit available on-site",
    ],
    tips: [
      "Sort trash (recyclables/non-recyclables)",
      "Use the buddy system",
      "Hydrate frequently",
    ],
  },
  {
    id: 2,
    headline: "🌳 Adopt a Spot, Own the Change 🌻",
    date: "Commitment: Year-Round (Minimum 6 Months)",
    time: "Flexible (Weekly or Bi-Weekly)",
    venue: "Public Spaces (Tree Pits, Bus Stops, Park Corners)",
    partners: ["Parks Dept. Logo", "Your Org Logo"],
    cta: "Tap to View Available Spots!",
    why:
      "Decentralizing upkeep ensures public spaces are consistently well-maintained, transforming neglected areas into neighborhood assets.",
    requirements: [
      "Submit a simple adoption application form",
      "Commit to basic upkeep (litter removal, minor weeding)",
      "Support Provided: Starter kit (Gloves, Tools) and Signage",
      "Reporting: Monthly status check-in via simple online form",
    ],
    tips: [
      "Focus on consistency over intensity",
      "Water any new plants regularly",
      "Report major damage to the city council",
    ],
  },
  {
    id: 3,
    headline: "🛠️ Learn Local, Build Together! 🌱",
    date: "June 14, 2026",
    time: "10:00 AM - 1:00 PM",
    venue: "Community Hall Terrace/Rooftop Garden",
    partners: ["Local Experts/DIY Group", "Your Org Logo"],
    cta: "Tap to Register Your Free Seat!",
    why:
      "Empowering residents with practical, sustainable skills reduces household waste, promotes self-reliance, and builds a stronger community network.",
    requirements: [
      "Priority Topic: Urban Composting & Home Plumbing Basics",
      "Bring a notebook; optional broken item for guided repair",
      "Cost: Free (Tools & materials provided for practice)",
      "Instructors: Expert volunteers needed for future sessions",
    ],
    tips: [
      "Wear clothes you don't mind getting dirty",
      "Arrive 15 mins early to network",
      "Think of a specific skill you want to learn",
    ],
  },
  {
    id: 4,
    headline: "🚨 Eyes on the Street, Safe in the Community 🛡️",
    date: "July 5, 2026",
    time: "6:00 PM - 7:30 PM (Initial Meeting)",
    venue: "Community Centre Meeting Room, Block A",
    partners: ["Local Police Station", "Your Org Logo"],
    cta: "Tap to Join the Information Session!",
    why:
      "An organized watch group is the most effective way to deter petty crime, improve lighting, and rapidly share crucial information during an emergency.",
    requirements: [
      "Mandatory 2-hour orientation session",
      "Submit background check form & Photo ID",
      "Commit minimum 1-hour patrol/week (flexible)",
      "Focus: Crime prevention, emergency contacts, street light reporting",
    ],
    tips: [
      "Never engage with criminals directly",
      "Report suspicious activity to the dedicated contact line",
      "Walk with a partner if possible",
    ],
  },
  {
    id: 5,
    headline: "🎤 Your Stage, Your Voice: Talent Night! ✨",
    date: "Aug 9, 2026",
    time: "7:00 PM - 9:00 PM (Doors Open 6:30 PM)",
    venue: "Local Auditorium/Outdoor Amphitheater",
    partners: ["Local Arts Group", "Your Org Logo"],
    cta: "Tap to Book Your Performance Slot!",
    why:
      "It's a key avenue for social bonding, promoting local artists, and providing a positive, drug-free platform for youth and seniors to express themselves.",
    requirements: [
      "Register; slots allocated on first-come, first-served basis",
      "Time limit: Maximum 5-minute performance per act",
      "Genres: Music, Poetry, Stand-up, Dance, Spoken Word, etc.",
      "Equipment: Mic, Speaker, Basic Digital Piano/Keyboard",
    ],
    tips: [
      "Arrive early for a sound-check",
      "Prepare for a smaller, supportive crowd",
      "Invite friends and family",
    ],
  },
  {
    id: 6,
    headline: "📥 Speak Up: Your Feedback Matters 🗣️",
    date: "System: Permanent (Physical) & Ongoing (Online)",
    time: "Review: Every Thu (Online) & Last Sat (Physical)",
    venue: "Community Centre Lobby & Online Portal",
    partners: ["Local Council Office", "Your Org Logo"],
    cta: "Tap to Submit a Suggestion Online!",
    why:
      "It creates a direct, transparent channel for communication, ensuring leaders are aware of concerns and can track service improvement over time.",
    requirements: [
      "Submit non-emergency suggestions, civic complaints, or program requests",
      "Include contact info (optional, encouraged for follow-up)",
      "Follow-Up: Monthly summary of resolved issues on the website",
      "Anonymity guaranteed for submissions",
    ],
    tips: [
      "Be clear and specific about the issue/suggestion",
      "Provide a photo/location if applicable",
      "Focus on solutions, not just problems",
    ],
  },
  {
    id: 7,
    headline: "👵 Bridge the Gap: Buddy Up! 🤝",
    date: "Program: 1-on-1 Mentorship & Assistance",
    time: "Commitment: 1 hour/week, minimum 4 months",
    venue: "Local Homes, Community Centre, or Online",
    partners: ["Senior Care NGO", "Your Org Logo"],
    cta: "Tap to Apply as a Buddy Today!",
    why:
      "Combats loneliness in seniors while giving younger volunteers valuable experience, fostering mutual respect and shared knowledge.",
    requirements: [
      "Commit 1 hour/week for at least 4 months",
      "Skills: Basic tech support, good listening",
      "Training: Mandatory 90-minute sensitisation provided",
      "Senior Focus: Reduce isolation; help with simple errands/tech",
    ],
    tips: [
      "Be patient with new technology",
      "Listen more than you speak",
      "Maintain program boundaries and report concerns immediately",
    ],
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
          <h3 className="text-xl font-bold text-green-800 mb-4">
            {activity.headline}
          </h3>

          <div className="space-y-3 mb-4">
            {activity.date && (
              <div className="flex items-center gap-2">
                <span className="text-green-600 font-semibold">📅 DATE:</span>
                <span className="text-lg font-bold text-gray-800">
                  {activity.date}
                </span>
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
                  <span
                    key={idx}
                    className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm">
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

          <div
            className={`transition-all duration-300 ease-out overflow-hidden ${
              open ? "max-h-[600px] opacity-100 mt-4" : "max-h-0 opacity-0"
            }`}>
            {!submitted ? (
              <form
                onSubmit={handleSubmit}
                className="space-y-3 bg-white rounded-lg p-4 border border-green-200">
                <h5 className="font-semibold text-green-800 mb-3">
                  Quick Registration
                </h5>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="e.g., 9876543210"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email ID
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="you@example.com"
                  />
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex justify-center items-center rounded-md bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 transition">
                    Submit
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="inline-flex justify-center items-center rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium px-4 py-2 transition">
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="rounded-md bg-green-50 border border-green-200 p-4 text-green-800 text-sm">
                Thank you! Your interest has been recorded. We'll reach out soon.
              </div>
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
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-sm text-gray-600">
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
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-sm text-gray-600">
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

const CommunityCare = () => {
  return (
    <div className="container mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          🫶 Community Care Initiatives
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Explore ongoing programs and upcoming events. Join in to make our
          neighborhoods cleaner, safer, skilled, and more connected.
        </p>
      </div>

      <div className="space-y-6">
        {activities.map((activity) => (
          <ActivityCard key={activity.id} activity={activity} />
        ))}
      </div>
    </div>
  );
};

export default CommunityCare;
