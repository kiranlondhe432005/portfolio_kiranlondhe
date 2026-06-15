import { GraduationCap, Calendar, Landmark, Award } from "lucide-react";

export default function Education() {
  const educationData = [
    {
      type: "B.E.",
      degree: "Bachelor of Engineering (Computer Engineering)",
      institution: "Ajeenkya DY Patil School of Engineering, Pune",
      university: "Affiliated with Savitribai Phule Pune University",
      duration: "2023 – 2027",
      score: "CGPA: 9.35 / 10",
      percentage: 93.5,
      description: "Focusing on advanced algorithms, database structures, web engineering, mobile development paradigms, and Artificial Intelligence fundamentals."
    },
    {
      type: "HSC",
      degree: "Higher Secondary Certificate (Science)",
      institution: "Junior College of Maharashtra State Board",
      university: "Maharashtra State Board",
      duration: "2021 – 2023",
      score: "Score: 73.17%",
      percentage: 73.17,
      description: "Rigorous focus on core subjects: Physics, Chemistry, Mathematics, and Computer Science."
    },
    {
      type: "SSC",
      degree: "Secondary School Certificate",
      institution: "Secondary School of Maharashtra State Board",
      university: "Maharashtra State Board",
      duration: "2020 – 2021",
      score: "Score: 90.60%",
      percentage: 90.6,
      description: "Gained core fundamentals in Math, Science, and Social Studies with high honors."
    }
  ];

  return (
    <section id="education" className="py-24 relative overflow-hidden bg-radial-gradient">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primaryCyan to-primaryPurple">
              Education History
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primaryCyan to-primaryPurple mx-auto rounded-full" />
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            My academic journey and scholastic accomplishments.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l border-gray-800 max-w-3xl mx-auto pl-6 sm:pl-8 space-y-12">
          
          {educationData.map((edu, index) => (
            <div key={index} className="relative group">
              
              {/* Timeline Bullet Node */}
              <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 bg-darkBg border-2 border-primaryCyan/40 group-hover:border-primaryPurple w-6 h-6 rounded-full flex items-center justify-center transition-colors shadow-lg">
                <div className="w-2.5 h-2.5 rounded-full bg-primaryCyan group-hover:bg-primaryPurple transition-colors" />
              </div>

              {/* Education Card */}
              <div className="glass-card p-6 border border-white/5 group-hover:border-white/10 relative overflow-hidden">
                {/* Background glow trail */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primaryCyan/5 to-primaryPurple/5 rounded-bl-full pointer-events-none" />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div className="flex items-center space-x-2.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-primaryCyan/10 text-primaryCyan text-xs font-semibold uppercase tracking-wider">
                      {edu.type}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center space-x-1 font-mono">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{edu.duration}</span>
                    </span>
                  </div>
                  <div className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-primaryCyan to-primaryPurple flex items-center space-x-1">
                    <Award className="w-4 h-4 text-primaryPurple" />
                    <span>{edu.score}</span>
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-gray-200 mb-1 group-hover:text-primaryCyan transition-colors">
                  {edu.degree}
                </h3>

                <div className="flex items-center space-x-2 text-sm text-gray-400 mb-3">
                  <Landmark className="w-4 h-4 text-gray-500" />
                  <span>{edu.institution}</span>
                </div>
                
                {edu.university && (
                  <p className="text-xs text-gray-500 italic mb-4">
                    {edu.university}
                  </p>
                )}

                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-4">
                  {edu.description}
                </p>

                {/* Score Progress Bar */}
                <div>
                  <div className="flex justify-between items-center text-xs text-gray-500 mb-1">
                    <span>Performance Progress</span>
                    <span>{edu.percentage}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-primaryCyan to-primaryPurple transition-all duration-1000"
                      style={{ width: `${edu.percentage}%` }}
                    />
                  </div>
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
