import { useState } from "react";
import { ExternalLink, Github, Eye, X, CheckCircle } from "lucide-react";

export default function Projects() {
  const [activeModal, setActiveModal] = useState(null);

  const projectsData = [
    {
      id: 1,
      title: "BloodLink – Blood & Hospital Bank Management",
      shortDesc: "Comprehensive MERN stack application connecting hospitals, blood banks, and donors in real time.",
      description: "BloodLink is a critical care platform designed to bridge the communication gap between blood banks, donor centers, and emergency hospital operations. It manages inventory status, handles live location-based emergency requests, and tracks donation chains dynamically.",
      tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Socket.io", "Tailwind CSS"],
      features: [
        "Role-based authentication & dashboard panels for Admin, Hospital, and Blood Bank.",
        "Real-time emergency blood request tracking and stock status monitoring.",
        "REST APIs built with Express and validated using strict token authentication.",
        "MongoDB schema integration with clean relationship setups for orders and request logs.",
        "Instant system notifications for urgent group requests."
      ],
      liveLink: "https://bloodlinkhb.netlify.app/",
      gitLink: "https://github.com/kiranlondhe432005/Bloodlink_hb",
      gradient: "from-red-500/20 via-rose-500/10 to-transparent",
      icon: "🩸"
    },
    {
      id: 2,
      title: "Cafe's Katta – Food Delivery Website",
      shortDesc: "A complete MERN stack web app featuring food ordering pipelines, carts, and Stripe payments.",
      description: "Cafe's Katta is a modern cafe e-commerce web app built to streamline ordering, menu tracking, and client checkout processes. Features custom user carts, Stripe payments, order tracking, and an admin panel to manage active recipes.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Stripe API", "Redux Toolkit"],
      features: [
        "Interactive food ordering catalog with category filters and instant cart counters.",
        "Secure Stripe payment integration to accept standard card payments.",
        "Role-based authorization restricting recipe additions and updates to administrators.",
        "Responsive grid layout optimizing UI experience across mobile and laptop screens.",
        "Persistent cart storage using Redux toolkit store configurations."
      ],
      liveLink: "https://caffes-katta.netlify.app/",
      gitLink: "https://github.com/kiranlondhe432005/caffe-s_katta",
      gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
      icon: "🍔"
    },
    {
      id: 3,
      title: "Financial Hub – Personal Finance Manager",
      shortDesc: "React-based personal budgeting tool with interactive visual dashboards and transaction history.",
      description: "Financial Hub is a comprehensive analytical application focused on personal balance management. Users track multiple streams of income and expenditure while forecasting loans and planning future savings benchmarks.",
      tech: ["React.js", "Chart.js", "Context API", "Local Storage", "CSS Grid"],
      features: [
        "Interactive expense tracking with category tagging (Food, Rent, Travel, etc.).",
        "Analytics dashboard charting dynamic income vs. expenditure ratios.",
        "Built-in EMI tracking and loan amortization calculators.",
        "Transaction history records with filters and deletion logs.",
        "Future financial target planners with status alert trackers."
      ],
      liveLink: "https://merry-dieffenbachia-bedfec.netlify.app/",
      gitLink: "https://github.com/kiranlondhe432005/assignment",
      gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
      icon: "💰"
    },
    {
      id: 4,
      title: "SereneMind – Healthcare Mobile App",
      shortDesc: "Flutter and Dart cross-platform mobile application providing healthcare management and mental wellness.",
      description: "SereneMind is a healthcare client application built in Flutter targeting Android and iOS devices. It focuses on offering a calm, accessible user interface for scheduling appointments, logging moods, and setting mental wellness reminders.",
      tech: ["Flutter", "Dart", "REST API", "Sqflite", "Provider", "Local Notifications"],
      features: [
        "Sleek and soothing UI styling prioritizing high accessibility and dark mode defaults.",
        "Local device authentication and secure backend REST API communication.",
        "Appointment schedulers with pushed notifications and alarm triggers.",
        "Progress tracking charts to log weekly mood check-ins and journal summaries.",
        "Curated directories for emergency medical support contact cards."
      ],
      liveLink: null,
      gitLink: "https://github.com/kiranlondhe432005/mental-health",
      gradient: "from-blue-500/20 via-indigo-500/10 to-transparent",
      icon: "🧠"
    }
  ];

  const openModal = (proj) => {
    setActiveModal(proj);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-radial-gradient">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primaryCyan to-primaryPurple">
              Featured Projects
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primaryCyan to-primaryPurple mx-auto rounded-full" />
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            A showcase of selected web and mobile applications I have designed and engineered.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project) => (
            <div 
              key={project.id}
              className="glass-card flex flex-col h-full border border-white/5 hover:border-white/10 overflow-hidden relative group"
            >
              {/* Visual Gradient Header representation of the app */}
              <div className={`h-48 bg-gradient-to-br ${project.gradient} relative flex items-center justify-center border-b border-white/5 group-hover:scale-[1.01] transition-transform duration-300`}>
                <span className="text-6xl filter drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] transform group-hover:scale-110 transition-transform duration-300">
                  {project.icon}
                </span>
                <div className="absolute top-4 left-4 px-2 py-0.5 rounded bg-darkBg/80 border border-white/10 text-[10px] font-mono text-gray-400">
                  ID: 0{project.id}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg sm:text-xl font-bold text-gray-200 mb-2 group-hover:text-primaryCyan transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6 flex-grow">
                  {project.shortDesc}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tech.slice(0, 4).map((t, idx) => (
                    <span 
                      key={idx}
                      className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/5 text-gray-400 text-[11px] font-medium"
                    >
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 4 && (
                    <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/5 text-gray-400 text-[11px] font-medium">
                      +{project.tech.length - 4} more
                    </span>
                  )}
                </div>

                {/* Card Actions */}
                <div className="flex items-center justify-between gap-4 mt-auto">
                  <button
                    onClick={() => openModal(project)}
                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs sm:text-sm font-semibold border border-white/10 text-gray-200 flex items-center space-x-1.5 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Details</span>
                  </button>

                  <div className="flex items-center space-x-2">
                    <a
                      href={project.gitLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-primaryCyan border border-white/10 transition-colors"
                      title="GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-gradient-to-r from-primaryCyan to-primaryBlue hover:from-primaryCyan/90 text-white shadow-md transition-colors"
                        title="Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Overlay */}
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-darkBg/80 backdrop-blur-md">
            <div className="glass-card w-full max-w-2xl bg-gray-950/90 border border-white/15 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
              
              {/* Modal Header */}
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl">{activeModal.icon}</span>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-200">
                      {activeModal.title}
                    </h3>
                    <p className="text-[10px] text-gray-500 font-mono">
                      Project Specifications
                    </p>
                  </div>
                </div>
                <button
                  onClick={closeModal}
                  className="p-1.5 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto space-y-6 flex-grow">
                <div>
                  <h4 className="text-xs font-bold text-primaryCyan tracking-wider uppercase mb-2">
                    Overview
                  </h4>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {activeModal.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-primaryPurple tracking-wider uppercase mb-3">
                    Key Features
                  </h4>
                  <ul className="space-y-2.5">
                    {activeModal.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-xs sm:text-sm text-gray-400">
                        <CheckCircle className="w-4.5 h-4.5 text-primaryCyan shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-emerald-500 tracking-wider uppercase mb-3">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeModal.tech.map((t, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-gray-300 text-xs font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-white/10 bg-darkBg/50 flex items-center justify-end space-x-4">
                <a
                  href={activeModal.gitLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 text-xs sm:text-sm font-semibold flex items-center space-x-2 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Repository</span>
                </a>
                {activeModal.liveLink && (
                  <a
                    href={activeModal.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-primaryCyan to-primaryPurple text-white text-xs sm:text-sm font-semibold flex items-center space-x-2 shadow-lg transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo Link</span>
                  </a>
                )}
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
