import { useState } from "react";
import { Briefcase, Calendar, CheckSquare, Sparkles } from "lucide-react";

export default function Experience() {
  const [activeTab, setActiveTab] = useState(0);

  const experienceData = [
    {
      company: "Skillected Pvt. Ltd.",
      role: "Full Stack Development Intern",
      period: "January 2026 – March 2026",
      responsibilities: [
        "Developed full-stack web applications utilizing the MERN (MongoDB, Express, React, Node) stack.",
        "Built robust, secure REST APIs with token-based JSON Web Token (JWT) authentication systems.",
        "Designed scalable, normalized SQL & NoSQL database structures prioritizing speed and queries.",
        "Improved application frontend load speeds and overall responsiveness across screens.",
        "Collaborated on version control using Git and created mock endpoints for API validation."
      ]
    },
    {
      company: "Careasa Healthcare",
      role: "Flutter Development Intern",
      period: "January 2026 – February 2026",
      responsibilities: [
        "Developed cross-platform Flutter applications targeting Android and iOS mobile environments.",
        "Designed responsive mobile user interfaces reflecting clean accessibility benchmarks.",
        "Implemented secure login flows, local storage options, and token session persistence.",
        "Integrated REST APIs with asynchronous JSON mapping and error handler configurations.",
        "Improved rendering performance, memory leaks, and overall user interaction experiences."
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-radial-gradient">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primaryCyan to-primaryPurple">
              Work Experience
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primaryCyan to-primaryPurple mx-auto rounded-full" />
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            Professional internships where I applied my computer engineering skills to deliver applications.
          </p>
        </div>

        {/* Interactive Experience Panels */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Tab Selection Column */}
          <div className="md:col-span-4 flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible gap-2 pb-4 md:pb-0 scrollbar-none">
            {experienceData.map((exp, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`w-full text-left px-5 py-4 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center space-x-3 whitespace-nowrap md:whitespace-normal border shrink-0 ${
                  activeTab === idx
                    ? "bg-gradient-to-r from-primaryCyan/15 to-primaryPurple/15 text-primaryCyan border-primaryCyan/40 shadow-md"
                    : "bg-white/5 text-gray-400 hover:text-white border-transparent hover:bg-white/10"
                }`}
              >
                <Briefcase className="w-4 h-4 shrink-0" />
                <span>{exp.company}</span>
              </button>
            ))}
          </div>

          {/* Details Content Box */}
          <div className="md:col-span-8 glass-card p-6 sm:p-8 border border-white/5 relative overflow-hidden min-h-[300px]">
            {/* Corner Light */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-primaryCyan/5 rounded-bl-full pointer-events-none" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 border-b border-white/10 pb-5">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-200">
                  {experienceData[activeTab].role}
                </h3>
                <span className="text-sm text-primaryPurple font-semibold mt-1 block">
                  {experienceData[activeTab].company}
                </span>
              </div>
              
              <div className="text-xs text-gray-400 flex items-center space-x-1.5 font-mono">
                <Calendar className="w-4.5 h-4.5 text-gray-500" />
                <span>{experienceData[activeTab].period}</span>
              </div>
            </div>

            {/* Responsibilities list */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-gray-400 tracking-wider uppercase mb-2 flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-primaryCyan animate-pulse" />
                <span>Core Contributions</span>
              </h4>
              
              <ul className="space-y-3">
                {experienceData[activeTab].responsibilities.map((resp, rIdx) => (
                  <li key={rIdx} className="flex items-start space-x-3 text-xs sm:text-sm text-gray-400 leading-relaxed">
                    <CheckSquare className="w-4 h-4 text-primaryCyan shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
