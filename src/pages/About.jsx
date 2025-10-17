import React, { useState } from "react";

const About = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 2500);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-sky-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 py-10">
        {/* 1) Overview */}
        <section className="max-w-5xl mx-auto mb-10">
          <div className="relative overflow-hidden rounded-2xl border border-green-100 bg-white/90 shadow-md">
            <div className="absolute -top-12 -right-12 w-56 h-56 bg-emerald-100 rounded-full blur-3xl opacity-60" />
            <div className="absolute -bottom-10 -left-14 w-64 h-64 bg-sky-100 rounded-full blur-3xl opacity-60" />
            <div className="relative p-6 sm:p-10">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3">About Our Initiative</h1>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                Our platform brings awareness and accessibility to social and environmental issues using
                data visualization and interactive dashboards. We spotlight challenges like climate change,
                healthcare inequality, education access, and waste management, and we empower people to act.
                Our goal is to build a focused, meaningful interface that bridges people and purpose through technology.
              </p>
            </div>
          </div>
        </section>

        {/* 2) Feedback */}
        <section className="max-w-5xl mx-auto mb-10">
          <div className="rounded-2xl border border-green-100 bg-white shadow-md p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">We Value Your Feedback 💬</h2>
            <p className="text-gray-600 mb-5 text-sm sm:text-base">
              Share your thoughts, suggestions, or issues to help us improve this platform.
            </p>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="Your name"
                />
              </div>
              <div className="sm:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="you@example.com"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  name="message"
                  rows="4"
                  value={form.message}
                  onChange={handleChange}
                  required
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="Tell us what you think..."
                />
              </div>
              <div className="sm:col-span-2 flex items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-md bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-5 py-2">
                  Send Feedback
                </button>
                {sent && (
                  <span className="text-emerald-700 text-sm">Thank you! Your feedback helps us grow 🌱</span>
                )}
              </div>
            </form>
          </div>
        </section>

        {/* 3) Contact */}
        <section className="max-w-5xl mx-auto">
          <div className="rounded-2xl border border-green-100 bg-white shadow-md p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Get in Touch 📞</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2 text-gray-700">
                <p>📧 Email: <a className="text-emerald-700 hover:underline" href="mailto:contact@greenimpact.org">contact@greenimpact.org</a></p>
                <p>🌐 Website: <a className="text-emerald-700 hover:underline" href="http://www.greenimpact.org/" target="_blank" rel="noreferrer">www.greenimpact.org</a></p>
                <p>📍 Address: Community Innovation Hub, Pune, India</p>
                <p>☎️ Helpline: +91-98765-43210</p>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center justify-center h-10 w-10 rounded-full border border-emerald-200 text-emerald-700 hover:bg-emerald-50 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.787-1.75-1.757 0-.971.784-1.758 1.75-1.758s1.75.787 1.75 1.758c0 .97-.784 1.757-1.75 1.757zm13.5 11.268h-3v-5.604c0-1.337-.027-3.059-1.865-3.059-1.865 0-2.151 1.457-2.151 2.964v5.699h-3v-10h2.881v1.367h.041c.401-.761 1.379-1.563 2.84-1.563 3.039 0 3.6 2.002 3.6 4.604v5.592z"/></svg>
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="inline-flex items-center justify-center h-10 w-10 rounded-full border border-emerald-200 text-emerald-700 hover:bg-emerald-50 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.35 3.608 1.324.975.976 1.262 2.243 1.324 3.609.058 1.265.069 1.645.069 4.849s-.011 3.584-.069 4.85c-.062 1.366-.349 2.633-1.324 3.608-.975.975-2.242 1.262-3.608 1.324-1.266.058-1.646.069-4.85.069s-3.584-.011-4.85-.069c-1.366-.062-2.633-.349-3.608-1.324-.975-.975-1.262-2.242-1.324-3.608C2.175 15.646 2.163 15.266 2.163 12s.012-3.584.07-4.85c.062-1.366.35-2.633 1.324-3.609C4.532 2.583 5.799 2.296 7.165 2.234 8.431 2.176 8.811 2.163 12 2.163zm0 1.837c-3.16 0-3.527.012-4.768.069-1.022.047-1.577.216-1.947.362-.49.19-.84.417-1.209.786-.369.369-.596.719-.786 1.209-.146.37-.315.925-.362 1.947-.057 1.241-.069 1.608-.069 4.768s.012 3.527.069 4.768c.047 1.022.216 1.577.362 1.947.19.49.417.84.786 1.209.369.369.719.596 1.209.786.37.146.925.315 1.947.362 1.241.057 1.608.069 4.768.069s3.527-.012 4.768-.069c1.022-.047 1.577-.216 1.947-.362.49-.19.84-.417 1.209-.786.369-.369.596-.719.786-1.209.146-.37.315-.925.362-1.947.057-1.241.069-1.608.069-4.768s-.012-3.527-.069-4.768c-.047-1.022-.216-1.577-.362-1.947-.19-.49-.417-.84-1.209-.786-.37-.146-.925-.315-1.947-.362-1.241-.057-1.608-.069-4.768-.069zm0 3.738a5.299 5.299 0 110 10.598 5.299 5.299 0 010-10.598zm0 1.837a3.462 3.462 0 100 6.924 3.462 3.462 0 000-6.924zm4.406-3.204a1.237 1.237 0 11-2.474 0 1.237 1.237 0 012.474 0z"/></svg>
                </a>
                <a
                  href="https://www.github.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center justify-center h-10 w-10 rounded-full border border-emerald-200 text-emerald-700 hover:bg-emerald-50 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M12 .5C5.73.5.9 5.33.9 11.6c0 4.87 3.16 9 7.54 10.45.55.1.76-.24.76-.54 0-.27-.01-1.16-.02-2.1-3.07.67-3.72-1.3-3.72-1.3-.5-1.27-1.22-1.6-1.22-1.6-1-.68.08-.67.08-.67 1.11.08 1.7 1.14 1.7 1.14.98 1.68 2.57 1.2 3.19.92.1-.71.38-1.2.69-1.48-2.45-.28-5.02-1.22-5.02-5.42 0-1.2.43-2.17 1.13-2.94-.11-.28-.49-1.4.11-2.92 0 0 .92-.3 3.02 1.12a10.46 10.46 0 015.5 0c2.1-1.42 3.02-1.12 3.02-1.12.6 1.52.22 2.64.11 2.92.7.77 1.13 1.74 1.13 2.94 0 4.21-2.58 5.14-5.04 5.41.39.34.74 1.01.74 2.04 0 1.47-.01 2.66-.01 3.02 0 .3.2.65.77.54 4.37-1.46 7.53-5.58 7.53-10.45C23.1 5.33 18.27.5 12 .5z"/></svg>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;


