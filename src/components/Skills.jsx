import { Layout, Server, Database, Code2, Wrench, Settings } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: Layout,
      color: "text-primaryCyan",
      skills: ["React.js", "Flutter", "HTML5", "CSS3", "JavaScript", "Responsive Design"]
    },
    {
      title: "Backend Engineering",
      icon: Server,
      color: "text-primaryPurple",
      skills: ["Node.js", "Express.js"]
    },
    {
      title: "Databases & Storage",
      icon: Database,
      color: "text-emerald-500",
      skills: ["MongoDB", "PostgreSQL", "MySQL"]
    },
    {
      title: "Programming Languages",
      icon: Code2,
      color: "text-rose-500",
      skills: ["JavaScript", "C++", "Dart", "Python"]
    },
    {
      title: "Developer Tools",
      icon: Wrench,
      color: "text-amber-500",
      skills: ["Git", "GitHub", "Thunder Client", "Postman"]
    },
    {
      title: "Core Concepts",
      icon: Settings,
      color: "text-primaryBlue",
      skills: ["REST APIs", "Authentication", "CRUD Operations", "Database Design", "API Integration"]
    }
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-radial-gradient">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primaryCyan to-primaryPurple">
              Skills &amp; Expertise
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primaryCyan to-primaryPurple mx-auto rounded-full" />
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            Technologies, frameworks, databases, and engineering principles I apply to build solutions.
          </p>
        </div>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div 
                key={index} 
                className="glass-card p-6 border border-white/5 hover:border-white/10 glow-border"
              >
                <div className="flex items-center space-x-3 mb-6">
                  <div className="p-2.5 bg-white/5 rounded-xl">
                    <Icon className={`w-5 h-5 ${category.color}`} />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-gray-200">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill, sIdx) => (
                    <span 
                      key={sIdx}
                      className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/5 hover:border-primaryCyan/30 hover:bg-white/10 text-gray-300 hover:text-primaryCyan text-xs sm:text-sm font-medium transition-all duration-200 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Animated Tech Showcase Showcase Banner */}
        <div className="mt-16 glass-card p-6 text-center border border-white/5 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primaryCyan/5 via-primaryPurple/5 to-primaryBlue/5 pointer-events-none" />
          <h4 className="text-sm font-bold text-gray-400 tracking-wider uppercase mb-6 relative z-10">
            Featured Tech Stack Showcase
          </h4>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 relative z-10 opacity-75">
            {["React", "Node.js", "Express", "MongoDB", "Flutter", "Dart", "JavaScript", "C++", "Python", "MySQL", "PostgreSQL", "Git", "Postman"].map((tech, idx) => (
              <span 
                key={idx}
                className="text-lg sm:text-xl font-extrabold tracking-tight text-gray-600 hover:text-gray-200 transition-colors duration-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
