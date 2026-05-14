"use client";

import { useState } from "react";

// Types for open positions
interface Position {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  salary: string; // Constant lucrative salary figure
  requirements: string[];
  qualifications: string[];
  responsibilities: string[];
}

// Kenyan counties list (47)
const COUNTIES = [
  "Baringo", "Bomet", "Bungoma", "Busia", "Elgeyo Marakwet",
  "Embu", "Garissa", "Homa Bay", "Isiolo", "Kajiado",
  "Kakamega", "Kericho", "Kiambu", "Kilifi", "Kirinyaga",
  "Kisii", "Kisumu", "Kitui", "Kwale", "Laikipia",
  "Lamu", "Machakos", "Makueni", "Mandera", "Marsabit",
  "Meru", "Migori", "Mombasa", "Murang'a", "Nairobi",
  "Nakuru", "Nandi", "Narok", "Nyamira", "Nyandarua",
  "Nyeri", "Samburu", "Siaya", "Taita Taveta", "Tana River",
  "Tharaka Nithi", "Trans Nzoia", "Turkana", "Uasin Gishu",
  "Vihiga", "Wajir", "West Pokot"
];

// Available positions data – JamboMart Supermarket Kenya-wide launch
const openPositions: Position[] = [
  {
    id: "sm-001",
    title: "Store Manager",
    department: "Operations",
    location: "All 47 Counties",
    type: "Full-time",
    salary: "KES 220,000 per month (gross) + performance bonuses",
    requirements: [
      "Minimum 3 years' experience in retail management, preferably in a supermarket setting.",
      "Proven track record of achieving sales targets and controlling shrinkage.",
      "Strong leadership and team-building skills.",
      "Excellent communication skills in both English and Kiswahili.",
      "Ability to work flexible hours, including weekends and public holidays.",
      "Must be willing to relocate anywhere within Kenya.",
    ],
    qualifications: [
      "Bachelor's Degree in Business Administration, Retail Management, or a related field.",
      "Certification in Retail Operations or Store Management (e.g., CIM, KIM) is an added advantage.",
      "Proficiency in inventory management systems and MS Office Suite.",
    ],
    responsibilities: [
      "Oversee daily store operations and ensure adherence to JamboMart standards.",
      "Manage, train, and mentor a team of up to 30 staff members.",
      "Drive sales, monitor KPIs, and prepare performance reports.",
      "Ensure optimal stock levels, minimize wastage, and coordinate with procurement.",
      "Handle customer escalations and foster a welcoming shopping experience.",
      "Enforce health, safety, and security policies in line with Kenyan regulations.",
    ],
  },
  {
    id: "asm-002",
    title: "Assistant Store Manager",
    department: "Operations",
    location: "Multiple Towns",
    type: "Full-time",
    salary: "KES 100,000 per month (gross) + staff discount",
    requirements: [
      "At least 2 years of supervisory experience in a retail environment.",
      "Demonstrated ability to lead teams and manage shifts.",
      "Strong numeric and analytical skills.",
      "Fluent in English and Kiswahili.",
    ],
    qualifications: [
      "Diploma or Bachelor's Degree in Business Management, Commerce, or equivalent.",
      "Computer literacy (Excel, POS systems) is mandatory.",
      "Knowledge of Kenyan retail labor laws is an advantage.",
    ],
    responsibilities: [
      "Assist the Store Manager in daily operations and act as Officer-in-Charge in their absence.",
      "Supervise cashiers, shelf stockers, and support staff.",
      "Monitor inventory levels and coordinate restocking schedules.",
      "Ensure pricing accuracy and planogram compliance.",
      "Prepare daily sales and banking reports.",
      "Uphold JamboMart’s customer service promise.",
    ],
  },
  {
    id: "cshr-003",
    title: "Cashier",
    department: "Front-End",
    location: "Various Towns",
    type: "Full-time / Part-time",
    salary: "KES 32,000 per month (full-time) + overtime allowances",
    requirements: [
      "At least a Kenya Certificate of Secondary Education (KCSE) with a minimum grade of D+.",
      "Basic arithmetic accuracy and attention to detail.",
      "Friendly, outgoing personality with a clean record of integrity.",
      "Ability to stand for extended periods.",
    ],
    qualifications: [
      "A certificate in Business Administration or Customer Service is an advantage.",
      "Previous cashier or teller experience is preferred but not required – training will be provided.",
      "Familiarity with electronic point-of-sale (POS) terminals is a plus.",
    ],
    responsibilities: [
      "Process customer purchases efficiently and accurately.",
      "Handle cash, M-Pesa till transactions, card payments, and issue receipts.",
      "Maintain a clean and organized checkout area.",
      "Assist customers with inquiries and direct them to products.",
      "Report any discrepancies or equipment faults immediately.",
    ],
  },
  {
    id: "sa-004",
    title: "Sales Associate / Shelf Stocker",
    department: "Sales Floor",
    location: "Nationwide",
    type: "Full-time",
    salary: "KES 28,000 per month + health cover",
    requirements: [
      "KCSE certificate or equivalent.",
      "Physically fit – able to lift and move stock up to 25 kg.",
      "Team player with a can-do attitude.",
      "Keen eye for product arrangement and freshness.",
    ],
    qualifications: [
      "No prior experience required; on-the-job training provided.",
      "Basic literacy and numeracy; ability to read expiry dates and product labels.",
    ],
    responsibilities: [
      "Receive, unpack, and shelve deliveries according to planograms.",
      "Rotate stock using FIFO (First In, First Out) method.",
      "Perform regular price checks and update shelf labels.",
      "Assist customers in locating items and carry purchases when necessary.",
      "Keep aisles, shelves, and storage areas spotless.",
      "Report low stock and near-expiry products to the supervisor.",
    ],
  },
  {
    id: "sec-005",
    title: "Security Guard",
    department: "Security & Safety",
    location: "All Branches",
    type: "Full-time / Shift-based",
    salary: "KES 25,000 per month + night shift allowance",
    requirements: [
      "Must be a Kenyan citizen aged 25–45 years.",
      "Certificate of Good Conduct (recent, less than 6 months old).",
      "Physically and medically fit; able to stand for long hours.",
      "Vigilant, honest, and calm under pressure.",
    ],
    qualifications: [
      "KCSE certificate or equivalent.",
      "Basic security training certificate from a recognized institution (e.g., KK Security, G4S, or NSIS).",
      "First Aid certificate is an added advantage.",
      "Prior experience as a guard in a retail or public-facing environment preferred.",
    ],
    responsibilities: [
      "Protect customers, staff, and property from theft, vandalism, and safety hazards.",
      "Conduct entry and exit checks, bag searches, and CCTV monitoring.",
      "Control access points and manage crowd flow during peak hours.",
      "Write incident reports and liaise with local police when necessary.",
      "Assist in fire drills and emergency evacuations.",
    ],
  },
  {
    id: "cln-006",
    title: "Cleaner",
    department: "Housekeeping",
    location: "All Towns",
    type: "Full-time",
    salary: "KES 22,000 per month + uniform & meals",
    requirements: [
      "Trustworthy, hardworking, and punctual.",
      "Ability to follow cleaning schedules and safety procedures.",
      "Good physical stamina.",
    ],
    qualifications: [
      "No formal education required; however, basic literacy is preferred.",
      "Experience in commercial cleaning or janitorial services is an advantage but not mandatory.",
    ],
    responsibilities: [
      "Clean and sanitize floors, restrooms, staff areas, and checkout counters.",
      "Empty trash bins and ensure proper waste segregation.",
      "Replenish cleaning supplies and report maintenance issues.",
      "Maintain a neat and welcoming exterior (compound, parking area).",
      "Follow health and hygiene standards as per KEBS guidelines.",
    ],
  },
  {
    id: "csr-007",
    title: "Customer Service Representative",
    department: "Customer Experience",
    location: "Head Office & Branches",
    type: "Full-time",
    salary: "KES 42,000 per month + airtime allowance",
    requirements: [
      "Excellent verbal and written communication in English and Kiswahili.",
      "At least 1 year experience in a customer-facing role.",
      "Problem-solving skills and patience when handling complaints.",
      "Proficient in using phone, email, and social media channels.",
    ],
    qualifications: [
      "Diploma in Customer Service, Public Relations, or Business Communication.",
      "ICT proficiency (MS Office, CRM tools).",
      "Knowledge of basic consumer rights under Kenyan law is a plus.",
    ],
    responsibilities: [
      "Act as the first point of contact for inquiries, feedback, and complaints.",
      "Manage customer loyalty programs and issue JamboMart reward cards.",
      "Coordinate with store teams to resolve issues within 24 hours.",
      "Gather and document customer insights to improve service.",
      "Represent JamboMart at community events and market activations.",
    ],
  },
  {
    id: "proc-008",
    title: "Procurement Officer",
    department: "Supply Chain",
    location: "Nairobi (Central Office)",
    type: "Full-time",
    salary: "KES 140,000 per month + annual bonus",
    requirements: [
      "Minimum 3 years of procurement experience, preferably in FMCG or retail.",
      "Strong negotiation and vendor management skills.",
      "Familiarity with Kenyan import regulations and KEBS standards.",
      "High integrity and zero tolerance for corruption.",
    ],
    qualifications: [
      "Bachelor’s Degree in Procurement, Supply Chain Management, or equivalent.",
      "Professional certification (CIPS, KISM) is mandatory.",
      "Proficiency in ERP systems (SAP, Navision) and advanced Excel.",
    ],
    responsibilities: [
      "Source and evaluate local and international suppliers for fresh produce, dry goods, and non-food items.",
      "Negotiate contracts to achieve best price without compromising quality.",
      "Coordinate logistics to ensure timely delivery across all branches.",
      "Monitor inventory turnover and avoid overstocking or stock-outs.",
      "Ensure compliance with Public Procurement and Disposal Act (where applicable) and company ethics.",
    ],
  },
];

// Main Career Page Component
export default function CareersPage() {
  const [expandedPosition, setExpandedPosition] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    county: "",       // preferred county/location
    position: "",
    coverLetter: "",
    cvFile: null as File | null,
  });
  const [certified, setCertified] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  // Toggle position details
  const togglePosition = (id: string) => {
    setExpandedPosition(expandedPosition === id ? null : id);
  };

  // Handle form field changes
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData((prev) => ({ ...prev, cvFile: file }));
  };

  // Submit application (simulated)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    // Basic validation
    if (
      !formData.fullName ||
      !formData.email ||
      !formData.phone ||
      !formData.county ||
      !formData.position ||
      !formData.coverLetter
    ) {
      setFormError("Please fill in all required fields, including your preferred county.");
      return;
    }
    if (!formData.cvFile) {
      setFormError("Please upload your CV (PDF or DOCX).");
      return;
    }
    if (!certified) {
      setFormError("You must certify the accuracy of your information and consent to background checks.");
      return;
    }

    // In a real app, POST to API endpoint
    // Simulate success
    setSubmitted(true);
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      county: "",
      position: "",
      coverLetter: "",
      cvFile: null,
    });
    setCertified(false);
  };

  return (
    <main className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Hero Section */}
      <section className="bg-green-700 text-white py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            JamboMart Supermarket
          </h1>
          <p className="text-xl md:text-2xl font-light mb-6">
            Launching in All 47 Counties – Your Neighborhood Store
          </p>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mb-8"></div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            We Are Hiring Across Kenya!
          </h2>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Join the team that is bringing fresh, affordable groceries to every
            Kenyan town. Explore our open positions and apply today.
          </p>
        </div>
      </section>

      {/* Why Join JamboMart */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6">
            <div className="text-green-700 text-4xl mb-3">🇰🇪</div>
            <h3 className="font-bold text-xl mb-2">Proudly Kenyan</h3>
            <p className="text-gray-600">
              JamboMart is built by Kenyans, for Kenyans. We create jobs and
              support local farmers and suppliers.
            </p>
          </div>
          <div className="p-6">
            <div className="text-green-700 text-4xl mb-3">💰</div>
            <h3 className="font-bold text-xl mb-2">Very Lucrative Pay</h3>
            <p className="text-gray-600">
              We offer some of the best salaries in the retail sector, plus
              bonuses, allowances, and staff discounts.
            </p>
          </div>
          <div className="p-6">
            <div className="text-green-700 text-4xl mb-3">🤝</div>
            <h3 className="font-bold text-xl mb-2">Inclusive Workplace</h3>
            <p className="text-gray-600">
              We celebrate diversity and provide equal opportunities in every
              county. Your voice matters.
            </p>
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section className="py-16 max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-2 text-green-800">
          Current Openings
        </h2>
        <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">
          Click on a position to view full details, salary, requirements, and
          qualifications. Then submit your application using the form below.
        </p>

        <div className="space-y-4">
          {openPositions.map((pos) => (
            <div
              key={pos.id}
              className="border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => togglePosition(pos.id)}
                className="w-full text-left px-6 py-5 flex flex-col md:flex-row md:items-center md:justify-between focus:outline-none"
              >
                <div>
                  <h3 className="text-xl font-semibold text-gray-800">
                    {pos.title}
                  </h3>
                  <div className="flex flex-wrap gap-3 mt-1 text-sm text-gray-500">
                    <span className="inline-flex items-center">
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                        />
                      </svg>
                      {pos.department}
                    </span>
                    <span className="inline-flex items-center">
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      {pos.location}
                    </span>
                    <span className="inline-flex items-center">
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      {pos.type}
                    </span>
                    {/* Lucrative salary badge – constant figure */}
                    <span className="inline-flex items-center font-medium text-green-700">
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      {pos.salary}
                    </span>
                  </div>
                </div>
                <svg
                  className={`w-6 h-6 mt-3 md:mt-0 transform transition-transform ${
                    expandedPosition === pos.id ? "rotate-180" : ""
                  } text-green-700`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {expandedPosition === pos.id && (
                <div className="px-6 pb-6 border-t border-gray-100 pt-4 animate-fadeIn">
                  {/* Salary highlight */}
                  <div className="bg-green-50 border border-green-200 rounded-md p-3 mb-4">
                    <p className="font-semibold text-green-800">
                      💰 Lucrative Salary
                    </p>
                    <p className="text-green-700 mt-1">{pos.salary}</p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-green-800 mb-2">
                        Requirements & Qualifications
                      </h4>
                      <ul className="list-disc list-inside space-y-2 text-gray-700">
                        {pos.requirements.map((req, i) => (
                          <li key={i} className="text-sm">
                            {req}
                          </li>
                        ))}
                        {pos.qualifications.map((qual, i) => (
                          <li key={`q-${i}`} className="text-sm font-medium text-green-900">
                            {qual}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-green-800 mb-2">
                        Key Responsibilities
                      </h4>
                      <ul className="list-disc list-inside space-y-2 text-gray-700">
                        {pos.responsibilities.map((resp, i) => (
                          <li key={i} className="text-sm">
                            {resp}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="mt-4 text-right">
                    <a
                      href="#application-form"
                      className="inline-block bg-green-700 text-white px-5 py-2 rounded-md text-sm hover:bg-green-800 transition"
                      onClick={() => {
                        setFormData((prev) => ({
                          ...prev,
                          position: pos.title,
                        }));
                      }}
                    >
                      Apply for this position ↓
                    </a>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Application Form Section */}
      <section
        id="application-form"
        className="py-16 bg-gray-50 border-t border-gray-200"
      >
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-green-800 mb-2">
            Submit Your Application
          </h2>
          <p className="text-center text-gray-500 mb-10">
            All fields marked with * are mandatory. Attach your detailed CV and
            a brief cover letter.
          </p>

          {submitted && (
            <div className="mb-8 p-4 bg-green-100 border border-green-400 text-green-800 rounded-md text-center">
              <strong>Asante sana!</strong> Your application has been received
              successfully. Our HR team will review it and contact you if
              shortlisted. Keep your phone on.
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 md:p-8 rounded-lg shadow-md border border-gray-200"
          >
            {formError && (
              <div className="mb-6 p-3 bg-red-50 border border-red-300 text-red-700 rounded text-sm">
                {formError}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                  placeholder="e.g., Jane Wanjiku Mwangi"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                  placeholder="e.g., janemwangi@email.com"
                />
              </div>

              {/* Safaricom Number */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Safaricom Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                  placeholder="e.g., 0712 345 678"
                />
              </div>

              {/* Preferred County / Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Preferred County / Location *
                </label>
                <select
                  name="county"
                  value={formData.county}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-600"
                >
                  <option value="">-- Select County --</option>
                  {COUNTIES.map((county) => (
                    <option key={county} value={county}>
                      {county}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Position Dropdown */}
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Position Applied For *
              </label>
              <select
                name="position"
                value={formData.position}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-600"
              >
                <option value="">-- Select a position --</option>
                {openPositions.map((pos) => (
                  <option key={pos.id} value={pos.title}>
                    {pos.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Cover Letter */}
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Cover Letter / Why should we hire you? *
              </label>
              <textarea
                name="coverLetter"
                rows={5}
                value={formData.coverLetter}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                placeholder="Tell us about yourself, your skills, and why you want to join JamboMart..."
              ></textarea>
            </div>

            {/* CV Upload */}
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Upload CV (PDF or DOCX, max 5MB) *
              </label>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
              />
              {formData.cvFile && (
                <p className="mt-1 text-sm text-green-700">
                  Selected: {formData.cvFile.name}
                </p>
              )}
            </div>

            {/* Certification Checkbox */}
            <div className="mt-8">
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={certified}
                  onChange={(e) => setCertified(e.target.checked)}
                  className="mt-1 h-4 w-4 text-green-700 border-gray-300 rounded focus:ring-green-600"
                />
                <span className="text-sm text-gray-700">
                  I certify that all information provided is accurate and verifiable.
                  I consent to background checks, reference verification, and
                  processing of my personal data in accordance with the Kenya Data
                  Protection Act (2019). *
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <div className="mt-8">
              <button
                type="submit"
                className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-3 px-6 rounded-md transition-colors text-lg"
              >
                Submit Official Application
              </button>
              <p className="text-xs text-gray-400 mt-3 text-center">
                By submitting, you agree to JamboMart’s privacy policy and
                consent to the processing of your personal data for recruitment
                purposes.
              </p>
            </div>

            {/* Response timeline note */}
            <div className="mt-6 text-center text-sm text-gray-500 border-t pt-4">
              <p>
                <span className="font-semibold text-gray-600">Response timeline:</span>{" "}
                5–10 working days. Do not contact HR for status updates.
              </p>
            </div>
          </form>
        </div>
      </section>

      {/* Footer Note */}
      <footer className="bg-green-900 text-green-100 py-6 text-center text-sm">
        <p>
          JamboMart Supermarket – Equal Opportunity Employer. We do not charge
          any fee at any stage of recruitment.
        </p>
        <p className="mt-1">
          For inquiries: careers@jambomart.co.ke | Nairobi, Kenya
        </p>
      </footer>
    </main>
  );
}