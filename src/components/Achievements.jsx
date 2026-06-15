import { Trophy, Award, FileCheck, BrainCircuit, Sparkles } from "lucide-react";

export default function Achievements() {
  const achievementsList = [
    {
      title: "Winner, Project-Based Learning Exhibition",
      subtitle: "Technical Project Exhibition (PBL) 2024",
      detail: "Awarded 1st place for designing and engineering a full-stack solutions system in college exhibition.",
      icon: Trophy,
      color: "text-amber-400",
      bg: "bg-amber-400/5",
      border: "hover:border-amber-400/30"
    },
    {
      title: "Full Stack Development Certification",
      subtitle: "Skillected Pvt. Ltd. Internship",
      detail: "Successfully completed hands-on software development training on MERN, REST, and database design.",
      icon: FileCheck,
      color: "text-primaryCyan",
      bg: "bg-primaryCyan/5",
      border: "hover:border-primaryCyan/30"
    },
    {
      title: "Flutter Development Certification",
      subtitle: "Careasa Healthcare Internship",
      detail: "Successfully built and deployed production code structures for Flutter iOS/Android application.",
      icon: Award,
      color: "text-primaryPurple",
      bg: "bg-primaryPurple/5",
      border: "hover:border-primaryPurple/30"
    },
    {
      title: "IBM SkillsBuild Certification",
      subtitle: "Getting Started with Artificial Intelligence",
      detail: "Acquired fundamental concepts of Machine Learning, Deep Learning, and AI ethics frameworks.",
      icon: BrainCircuit,
      color: "text-primaryBlue",
      bg: "bg-primaryBlue/5",
      border: "hover:border-primaryBlue/30"
    },
    {
      title: "Smart India Hackathon Participant",
      subtitle: "SIH Internal Round, College Level",
      detail: "Participated in designing software prototypes targeting nation-wide challenge statements.",
      icon: Sparkles,
      color: "text-rose-500",
      bg: "bg-rose-500/5",
      border: "hover:border-rose-500/30"
    }
  ];

  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-radial-gradient">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primaryCyan to-primaryPurple">
              Achievements &amp; Certificates
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primaryCyan to-primaryPurple mx-auto rounded-full" />
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            Certifications, awards, and hackathon involvements highlighting my engineering growth.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {achievementsList.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className={`glass-card p-6 border border-white/5 transition-all duration-300 hover:scale-[1.02] flex flex-col justify-between ${item.border}`}
              >
                <div>
                  {/* Icon Frame */}
                  <div className={`p-3 rounded-xl w-fit mb-5 ${item.bg}`}>
                    <Icon className={`w-6 h-6 ${item.color}`} />
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-gray-200 mb-1 leading-snug">
                    {item.title}
                  </h3>
                  
                  <span className="text-xs text-primaryCyan font-mono block mb-3">
                    {item.subtitle}
                  </span>

                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
