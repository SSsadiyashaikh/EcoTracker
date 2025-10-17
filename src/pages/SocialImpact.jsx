import React, { useState } from "react";

const activities = [
  {
    id: 1,
    headline: "🩸 Donate Blood, Save Lives 🩸",
    date: "Dec 14, 2025",
    time: "10:00 AM - 4:00 PM",
    venue: "Community Hall, Sector 15",
    partners: ["Hospital Logo", "Your Org Logo"],
    cta: "Tap to Pre-Register!",
    whyDonate:
      "One unit is split into components (RBCs, Platelets, Plasma), helping up to three people in critical need.",
    requirements: [
      "Age 18-65 years",
      "Must Weigh: ≥ 50 kg",
      "Must be: In Good Health",
      "Last Donation: ≥ 3 months ago",
      "Bring: Photo ID",
    ],
    tips: ["Eat well", "Drink water", "Get rest"],
  },
  {
    id: 2,
    headline: "🥫 Food Donation Drive: Share a Meal 🍽️",
    date: "Dec 20 - 21, 2025",
    time: "11:00 AM - 6:00 PM",
    venue: "Local Supermarket Entrance & Community Centre",
    partners: ["Local NGO Logo", "Your Org Logo"],
    cta: "Tap to Volunteer for Distribution!",
    whyDonate:
      "A simple grocery kit can sustain a family for a week, preventing hunger and malnutrition in vulnerable communities.",
    requirements: [
      "Expiry Date ≥ 3 months away",
      "Must Be: Sealed original packaging",
      "Priority Items: Rice, Flour, Pulses (Daal), Oil, Sugar, Salt",
      "Bring: Groceries, Personal Hygiene Items (Soap, Shampoo)",
    ],
    tips: ["Check expiry dates", "Pack items securely", "Label bulk boxes"],
  },
  {
    id: 3,
    headline: "👀 Clear Vision, Brighter Future ✨",
    date: "Jan 18, 2026",
    time: "9:00 AM - 3:00 PM",
    venue: "Primary Health Centre (PHC), Ward 5",
    partners: ["Hospital/Clinic Logo", "Your Org Logo"],
    cta: "Tap to Book a Free Appointment!",
    whyDonate:
      "Early detection of conditions like Glaucoma and Cataract is crucial to prevent permanent blindness.",
    requirements: [
      "Priority Group: Age ≥ 40 years & Children (6-14 years)",
      "Must Bring: Previous Spectacle/Contact Lens Prescription (if any)",
      "Must Be: Prepared for a 1-hour wait",
      "Services Offered: Vision test, Glaucoma screening, Basic Cataract check, Free spectacle distribution (limited stock)",
    ],
    tips: [
      "Get a good night's sleep",
      "Do not wear makeup/contact lenses",
      "Bring a friend/family member if required",
    ],
  },
  {
    id: 4,
    headline: "🐕 Rabies-Free Community Drive 💉",
    date: "Feb 2, 2026",
    time: "2:00 PM - 5:00 PM",
    venue: "Local Park/Shelter Ground",
    partners: ["Veterinary Clinic Logo", "Your Org Logo"],
    cta: "Tap to Register Your Dog!",
    whyDonate:
      "Rabies is 100% fatal but 100% preventable. Mandatory vaccination protects both animals and the entire human community.",
    requirements: [
      "Must Be: Healthy and alert (no visible illness)",
      "Minimum Age: ≥ 3 months (for the first Rabies shot)",
      "Must Be: Brought on a strong leash/in a secure carrier",
      "Owner Must Bring: Previous vaccination records (if applicable) & Photo ID",
    ],
    tips: [
      "Muzzle your pet if they are aggressive",
      "Maintain distance from other pets",
      "Keep children away from the vaccination area",
    ],
  },
  {
    id: 5,
    headline: "📚 Books for Knowledge 📖",
    date: "March 15, 2026",
    time: "10:00 AM - 1:00 PM",
    venue: "Municipal School Library, Block C",
    partners: ["Local School/Library", "Your Org Logo"],
    cta: "Drop off Books at Collection Points by Feb 28!",
    whyDonate:
      "Access to educational materials is a major hurdle. Donating books ensures continuous learning for students who cannot afford new ones.",
    requirements: [
      "Must Bring: School ID/Proof of low-income status",
      "Priority Groups: Students from Grades 5 to 12",
      "Book Genres Available: School Textbooks (NCERT/State Board), Novels, Entrance Exam Guides",
      "Donor Guidelines: Donate books in good condition (no missing pages, minimum writing)",
    ],
    tips: [
      "Arrive on time to ensure best selection",
      "Be ready to show required documents",
      "Take only what you need",
    ],
  },
  {
    id: 6,
    headline: "🚨 Be Ready: Disaster Mock Drill ⛑️",
    date: "April 20, 2026",
    time: "9:00 AM - 12:00 PM",
    venue: "Local Community Ground/School Playground",
    partners: ["Civil Defence Logo", "Your Org Logo"],
    cta: "Tap to Register for the Training!",
    whyDonate:
      "Effective community response in the first 'Golden Hour' saves the most lives. Practice turns knowledge into instinct.",
    requirements: [
      "Must Be: Physically able to participate in simulation exercises",
      "Recommended Age: ≥ 16 years",
      "Wear: Comfortable clothes and closed-toe shoes",
      "Drill Focus: Earthquake response, Basic First Aid (CPR), Fire Safety & Evacuation Procedures",
    ],
    tips: [
      "Review basic emergency numbers",
      "Identify the nearest 'Safe Zone' in your area",
      "Be attentive to the instructors",
    ],
  },
  {
    id: 7,
    headline: "🧑‍💻 Mentor a Mind: Remote Teaching 🎓",
    date: "Ongoing Program",
    time: "2 Hours/Week (Flexible Scheduling)",
    venue: "Secure Video Conferencing (Zoom/Google Meet)",
    partners: ["Education NGO Logo", "Your Org Logo"],
    cta: "Tap to Apply as an Online Mentor!",
    whyDonate:
      "You bridge the digital divide. Consistent, high-quality teaching and mentorship can fundamentally change a child's life trajectory.",
    requirements: [
      "Must Have: Proficiency in a core subject (Maths, Science, English, etc.)",
      "Must Commit: To a minimum of 3 months of service",
      "Required Equipment: Stable Internet Connection, Laptop/Tablet, Webcam",
      "Student Focus: Rural/Slum children lacking access to private tuition or online resources",
    ],
    tips: [
      "Be patient and adaptable",
      "Prepare visual aids",
      "Focus on building confidence",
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
        {/* Column 1: Banner & Action */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 border-r border-green-100">
          <h3 className="text-xl font-bold text-green-800 mb-4">
            {activity.headline}
          </h3>

          <div className="space-y-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="text-green-600 font-semibold">📅 DATE:</span>
              <span className="text-lg font-bold text-gray-800">
                {activity.date}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-600 font-semibold">🕐 TIME:</span>
              <span className="text-gray-700">{activity.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-600 font-semibold">📍 VENUE:</span>
              <span className="text-gray-700">{activity.venue}</span>
            </div>
          </div>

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

          {!open && (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors mb-4">
              {activity.cta}
            </button>
          )}

          <div className="bg-green-100 rounded-lg p-3">
            <h4 className="font-semibold text-green-800 mb-2">
              Why Participate?
            </h4>
            <p className="text-sm text-green-700">{activity.whyDonate}</p>
          </div>

          {/* Volunteer Form */}
          <div
            className={`transition-all duration-300 ease-out overflow-hidden ${
              open ? "max-h-[600px] opacity-100 mt-4" : "max-h-0 opacity-0"
            }`}>
            {!submitted ? (
              <form
                onSubmit={handleSubmit}
                className="space-y-3 bg-white rounded-lg p-4 border border-green-200">
                <h5 className="font-semibold text-green-800 mb-3">
                  Volunteer Registration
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
                Thank you for volunteering! We will contact you soon.
              </div>
            )}
          </div>
        </div>

        {/* Column 2: Requirements & Details */}
        <div className="p-6">
          <h4 className="font-bold text-gray-800 mb-4 text-lg">
            Requirements & Guidelines
          </h4>

          <div className="space-y-4">
            <div>
              <h5 className="font-semibold text-gray-700 mb-2">
                Eligibility Checklist:
              </h5>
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

const SocialImpact = () => {
  return (
    <div className="container mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          📅 Awareness and Activity Calendar
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Join our community initiatives and make a positive impact. Each
          activity is designed to bring people together for meaningful causes.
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

export default SocialImpact;
