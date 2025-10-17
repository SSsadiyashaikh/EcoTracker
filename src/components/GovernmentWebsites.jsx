import React, { useState } from "react";

const GovernmentWebsites = ({ embedded = false, defaultOpen = false, title = "Government Resources & Helplines" }) => {
  const [open, setOpen] = useState(defaultOpen || embedded);

  const websites = [
    {
      name: "Ministry of Environment, Forest and Climate Change (MoEFCC)",
      website: "moef.gov.in",
      phone: "011-20819265, 011-20819277",
      address: "Indira Paryavaran Bhawan, Jorbagh Road, New Delhi – 110 003",
      description:
        "Central ministry responsible for environmental policy and forest conservation in India.",
    },
    {
      name: "Central Pollution Control Board (CPCB)",
      website: "cpcb.nic.in/contact-us/",
      phone: "+91-11-43102030",
      email: "cpcb.ccbp@nic.in",
      address: "Parivesh Bhawan, East Arjun Nagar, Delhi-110032",
      description:
        "National agency for pollution control and environmental quality monitoring.",
    },
    {
      name: "PARIVESH Portal (Environment Clearance)",
      website: "environmentclearance.nic.in/report/contactus.aspx?state_id=25",
      phone: "1800119792 (9:00 AM to 5:30 PM on working days)",
      email: "monitoring-ec@nic.in, monitoring-fc@nic.in",
      description:
        "Online portal for environmental clearances and forest approvals.",
    },
    {
      name: "Centralized Public Grievance Redress and Monitoring System (CPGRAMS)",
      website: "pgportal.gov.in",
      description:
        "National portal for lodging and tracking public grievances with government departments.",
    },
    {
      name: "Ministry of Social Justice and Empowerment",
      phone: "011-23381001, 23381390, 011-23012175, 23012195",
      address: "Room No. 110, North Block, New Delhi – 110001",
      description:
        "Ministry handling social justice, empowerment, and welfare programs.",
    },
    {
      name: "Ministry of Health & Family Welfare",
      phone: "011-23062205",
      email: "poonam.22@gov.in",
      address: "Room No. 211-D, Nirman Bhawan, New Delhi – 110011",
      description:
        "Central ministry for health policies and family welfare programs.",
    },
  ];

  const helplines = [
    { name: "National Consumer Helpline", number: "1915" },
    { name: "Cybercrime Helpline", number: "1930" },
    { name: "Women Helpline (Police)", number: "1091" },
    { name: "Emergency Response Support System (ERSS)", number: "112" },
  ];

  const handleWebsiteClick = (url) => {
    window.open(`https://${url}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section className={embedded ? "" : "w-full py-10 px-4 sm:px-8"}>
      <div className={embedded ? "" : "max-w-4xl mx-auto"}>
        {!embedded && (
          <div className="flex items-center justify-center">
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="w-full max-w-3xl inline-flex items-center justify-center gap-3 rounded-xl border border-green-300 bg-white px-6 py-4 text-green-800 font-semibold shadow-sm hover:bg-green-50 hover:shadow text-base sm:text-lg transition-colors">
              Government & NGO Links
              <span
                className={`ml-1 inline-block transition-transform ${open ? "rotate-180" : "rotate-0"}`}>
                ▼
              </span>
            </button>
          </div>
        )}

        <div
          className={`${embedded ? "mt-0" : "mt-6"} transition-all duration-300 ease-out overflow-hidden ${
            open ? "max-h-[2000px] opacity-100 translate-y-0" : "max-h-0 opacity-0 -translate-y-1"
          }`}>
          <div className="bg-white/95 rounded-2xl shadow-md hover:shadow-xl transition-shadow will-change-transform hover:-translate-y-0.5 border border-green-100">
            <div className="p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-extrabold text-green-800 mb-6 text-center">
                {title}
              </h3>

              {/* Government Websites */}
              <div className="mb-8">
                <h4 className="text-lg font-bold text-gray-800 mb-4">
                  Government Websites
                </h4>
                <div className="space-y-4">
                  {websites.map((site, index) => (
                    <div
                      key={index}
                      className="bg-green-50/60 rounded-lg p-4 border border-green-100">
                      <h5 className="font-semibold text-green-800 mb-2">
                        {site.name}
                      </h5>
                      <p className="text-sm text-gray-600 mb-3">
                        {site.description}
                      </p>

                      <div className="space-y-1 text-sm">
                        {site.website && (
                          <div className="flex items-center gap-2">
                            <span className="text-gray-500">Website:</span>
                            <button
                              onClick={() => handleWebsiteClick(site.website)}
                              className="text-blue-600 hover:text-blue-800 underline cursor-pointer"
                              onDoubleClick={() =>
                                handleWebsiteClick(site.website)
                              }>
                              {site.website}
                            </button>
                          </div>
                        )}
                        {site.phone && (
                          <div className="flex items-center gap-2">
                            <span className="text-gray-500">Phone:</span>
                            <span className="text-gray-700">{site.phone}</span>
                          </div>
                        )}
                        {site.email && (
                          <div className="flex items-center gap-2">
                            <span className="text-gray-500">Email:</span>
                            <span className="text-gray-700">{site.email}</span>
                          </div>
                        )}
                        {site.address && (
                          <div className="flex items-center gap-2">
                            <span className="text-gray-500">Address:</span>
                            <span className="text-gray-700">
                              {site.address}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Emergency Helplines */}
              <div>
                <h4 className="text-lg font-bold text-gray-800 mb-4">
                  Emergency Helplines
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {helplines.map((helpline, index) => (
                    <div
                      key={index}
                      className="bg-red-50/60 rounded-lg p-3 border border-red-100">
                      <div className="font-semibold text-red-800">
                        {helpline.name}
                      </div>
                      <div className="text-lg font-bold text-red-600">
                        {helpline.number}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GovernmentWebsites;
