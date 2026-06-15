import { Terminal, Award, BookOpen, BrainCircuit, Heart } from "lucide-react";

export default function About() {
  const stats = [
    { label: "Academic Standings", val: "9.35 CGPA", sub: "Out of 10.0", icon: Award, color: "text-primaryCyan" },
    { label: "Education Focus", val: "B.E. Computer", sub: "4th Year Student", icon: BookOpen, color: "text-primaryPurple" },
    { label: "Core Interests", val: "Web & Mobile", sub: "MERN Stack + Flutter", icon: Heart, color: "text-rose-500" },
    { label: "Next Horizon", val: "AI / ML Focus", sub: "Smart Integrations", icon: BrainCircuit, color: "text-primaryBlue" },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-radial-gradient">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primaryCyan to-primaryPurple">
              About Me
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primaryCyan to-primaryPurple mx-auto rounded-full" />
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            Driven computer engineering student with a strong academic foundation and practical application development experience.
          </p>
        </div>

        {/* Section Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Stats & Text */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-gray-200">
                Hi, I'm a Developer committed to building impact-driven solutions.
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                I am currently in my 4th Year of Bachelor of Engineering in Computer Engineering at <strong>Ajeenkya DY Patil School of Engineering, Pune</strong>, affiliated with Savitribai Phule Pune University. I maintain a CGPA of <strong>9.35</strong>.
              </p>
              <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                My primary focus revolves around the MERN Stack (MongoDB, Express, React, Node) and Flutter for responsive cross-platform mobile app development. I enjoy taking on challenging structural problems, writing clean modular code, and building robust RESTful APIs. I am actively seeking software engineering internships and full-time positions.
              </p>
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i} className="glass-card p-5 border border-white/5 hover:border-white/10 flex items-start space-x-4">
                    <div className="p-3 bg-white/5 rounded-xl">
                      <Icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold tracking-wider text-gray-500 uppercase">{stat.label}</h4>
                      <div className="text-lg font-bold text-gray-200 mt-1">{stat.val}</div>
                      <p className="text-xs text-gray-400 mt-0.5">{stat.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Coding Specs Terminal */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-gray-950/80 shadow-2xl overflow-hidden">
              {/* Terminal Title Bar */}
              <div className="bg-gray-900 px-4 py-3 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500" />
                  <span className="w-3 h-3 rounded-full bg-amber-500" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <div className="text-xs text-gray-500 flex items-center space-x-1.5 font-mono">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>developer_specs.json</span>
                </div>
                <div className="w-10" />
              </div>

              {/* Terminal Body */}
              <div className="p-6 font-mono text-xs sm:text-sm leading-relaxed text-gray-300 overflow-x-auto">
                <pre>
                  <code>
{`{
  `}<span className="text-primaryCyan">"owner"</span>{`: `}<span className="text-amber-300">"Kiran Sambhaji Londhe"</span>{`,
  `}<span className="text-primaryCyan">"role"</span>{`: `}<span className="text-amber-300">"Computer Engineering Student"</span>{`,
  `}<span className="text-primaryCyan">"currentYear"</span>{`: `}<span className="text-purple-400">4</span>{`,
  `}<span className="text-primaryCyan">"academicCgpa"</span>{`: `}<span className="text-purple-400">9.35</span>{`,
  `}<span className="text-primaryCyan">"primarySkills"</span>{`: [
    `}<span className="text-amber-300">"React.js"</span>{`,
    `}<span className="text-amber-300">"MERN Stack"</span>{`,
    `}<span className="text-amber-300">"Flutter &amp; Dart"</span>{`,
    `}<span className="text-amber-300">"C++"</span>{`
  ],
  `}<span className="text-primaryCyan">"passions"</span>{`: [
    `}<span className="text-amber-300">"Full Stack Web Development"</span>{`,
    `}<span className="text-amber-300">"Mobile App Architectures"</span>{`,
    `}<span className="text-amber-300">"AI-Driven Integrations"</span>{`
  ],
  `}<span className="text-primaryCyan">"status"</span>{`: `}<span className="text-amber-300">"Actively Seeking Internships"</span>{`,
  `}<span className="text-primaryCyan">"location"</span>{`: `}<span className="text-amber-300">"Pune, Maharashtra, India"</span>{`
}`}
                  </code>
                </pre>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
