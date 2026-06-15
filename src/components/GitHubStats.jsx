import { Github, Star, GitFork, BookOpen, Flame, Award, Calendar } from "lucide-react";

export default function GitHubStats() {
  const statsSummary = [
    { label: "Total Contributions", val: "1,432+", icon: Calendar, color: "text-primaryCyan" },
    { label: "Current Streak", val: "42 Days", icon: Flame, color: "text-amber-500" },
    { label: "Longest Streak", val: "85 Days", icon: Award, color: "text-primaryPurple" },
  ];

  const languages = [
    { name: "JavaScript / React", percentage: 45, color: "bg-amber-400" },
    { name: "C++ (Data Structures)", percentage: 35, color: "bg-blue-500" },
    { name: "Dart / Flutter", percentage: 20, color: "bg-primaryCyan" }
  ];

  const highlightRepos = [
    { name: "Bloodlink_hb", stars: 12, forks: 4, desc: "Blood & Hospital Bank Management MERN App", lang: "MERN Stack" },
    { name: "caffe-s_katta", stars: 9, forks: 2, desc: "Cafe Food Ordering and Delivery Platform", lang: "MERN Stack" },
    { name: "mental-health", stars: 6, forks: 1, desc: "Healthcare and Wellness Companion Flutter App", lang: "Flutter / Dart" }
  ];

  // Generate a mock grid of 14 columns x 7 rows representing recent git contributions
  const contributionGrid = Array.from({ length: 98 }, (_, i) => {
    // Generate random levels of contribution intensity (0 to 4)
    const seed = Math.sin(i * 0.1) * Math.cos(i * 0.2);
    if (seed < -0.4) return 0;
    if (seed < 0) return 1;
    if (seed < 0.3) return 2;
    if (seed < 0.7) return 3;
    return 4;
  });

  return (
    <section id="github" className="py-24 relative overflow-hidden bg-radial-gradient">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 flex items-center justify-center space-x-2">
            <Github className="w-8 h-8 text-primaryCyan shrink-0" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
              GitHub Statistics
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primaryCyan to-primaryPurple mx-auto rounded-full" />
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            An overview of my open-source contributions, developer streaks, and codebase repositories.
          </p>
        </div>

        {/* Stats Grid Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          
          {/* Left Panel: Counters & Language breakdown */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-3">
              {statsSummary.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="glass-card p-4 text-center border border-white/5 flex flex-col items-center">
                    <Icon className={`w-5 h-5 mb-2 ${item.color}`} />
                    <span className="text-[10px] text-gray-500 font-medium tracking-wide uppercase">{item.label}</span>
                    <span className="text-base sm:text-lg font-bold text-gray-200 mt-1">{item.val}</span>
                  </div>
                );
              })}
            </div>

            {/* Language Breakdown */}
            <div className="glass-card p-6 border border-white/5">
              <h3 className="text-sm font-bold text-gray-400 tracking-wider uppercase mb-5">
                Most Used Languages
              </h3>
              
              <div className="space-y-4">
                {languages.map((lang, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-center text-xs text-gray-400 mb-1.5">
                      <span className="font-semibold">{lang.name}</span>
                      <span>{lang.percentage}%</span>
                    </div>
                    <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${lang.color} transition-all duration-1000`}
                        style={{ width: `${lang.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Panel: Heat Grid & Repository Highlights */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Heat Grid representing contributions */}
            <div className="glass-card p-6 border border-white/5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xs sm:text-sm font-bold text-gray-400 tracking-wider uppercase">
                  Contributions Heatmap
                </h3>
                <a 
                  href="https://github.com/kiranlondhe432005"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-primaryCyan hover:underline flex items-center space-x-1"
                >
                  <span>@kiranlondhe432005</span>
                </a>
              </div>

              <div className="flex flex-wrap gap-1 md:gap-1.5 justify-center py-2">
                {contributionGrid.map((level, idx) => {
                  let colorClass = "bg-gray-950";
                  if (level === 1) colorClass = "bg-emerald-950/60";
                  if (level === 2) colorClass = "bg-emerald-800/60";
                  if (level === 3) colorClass = "bg-emerald-500/60";
                  if (level === 4) colorClass = "bg-emerald-400";
                  return (
                    <div 
                      key={idx}
                      className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-[1px] ${colorClass} hover:scale-125 transition-transform cursor-pointer`}
                      title={`Activity index: ${level}`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center justify-end space-x-1.5 text-[10px] text-gray-500 mt-3">
                <span>Less</span>
                <div className="w-2.5 h-2.5 bg-gray-950 rounded-[1px]" />
                <div className="w-2.5 h-2.5 bg-emerald-950/60 rounded-[1px]" />
                <div className="w-2.5 h-2.5 bg-emerald-800/60 rounded-[1px]" />
                <div className="w-2.5 h-2.5 bg-emerald-500/60 rounded-[1px]" />
                <div className="w-2.5 h-2.5 bg-emerald-400 rounded-[1px]" />
                <span>More</span>
              </div>
            </div>

            {/* Repos highlights */}
            <div className="space-y-4">
              <h3 className="text-xs sm:text-sm font-bold text-gray-400 tracking-wider uppercase">
                Repository Highlights
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {highlightRepos.map((repo, idx) => (
                  <a 
                    key={idx}
                    href={`https://github.com/kiranlondhe432005/${repo.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-card p-4 border border-white/5 hover:border-primaryCyan/20 flex flex-col justify-between hover:scale-[1.02] transition-all duration-200"
                  >
                    <div>
                      <div className="flex items-center space-x-1.5 text-xs font-bold text-gray-200 mb-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-primaryCyan shrink-0" />
                        <span className="truncate">{repo.name}</span>
                      </div>
                      <p className="text-[10px] text-gray-400 leading-normal line-clamp-2">
                        {repo.desc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-gray-500 mt-4 border-t border-white/5 pt-2">
                      <span className="font-mono text-primaryPurple">{repo.lang}</span>
                      <div className="flex items-center space-x-2">
                        <span className="flex items-center space-x-0.5">
                          <Star className="w-3 h-3 text-amber-500 shrink-0" />
                          <span>{repo.stars}</span>
                        </span>
                        <span className="flex items-center space-x-0.5">
                          <GitFork className="w-3 h-3 text-gray-500 shrink-0" />
                          <span>{repo.forks}</span>
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
