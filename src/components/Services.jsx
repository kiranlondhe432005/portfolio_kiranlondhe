import { Monitor, Smartphone, Globe, Database, PenTool, LayoutTemplate } from "lucide-react";

export default function Services() {
  const servicesList = [
    {
      title: "Full Stack Web Development",
      description: "Building end-to-end web architectures using standard JavaScript libraries, handling server nodes, clients, and assets.",
      icon: Globe,
      color: "text-primaryCyan",
      bg: "bg-primaryCyan/5",
      features: ["Custom client integrations", "State management setups", "SEO ready interfaces"]
    },
    {
      title: "MERN Stack Development",
      description: "Developing scalable database-driven websites utilizing MongoDB databases, Express nodes, React.js UI, and Node servers.",
      icon: Monitor,
      color: "text-primaryPurple",
      bg: "bg-primaryPurple/5",
      features: ["Fast SPA routes", "Schema normalization", "JSON Web Token flows"]
    },
    {
      title: "Flutter App Development",
      description: "Engineering native compilation cross-platform mobile apps for Android & iOS with custom state management and layouts.",
      icon: Smartphone,
      color: "text-rose-500",
      bg: "bg-rose-500/5",
      features: ["Native app performance", "REST API connections", "Offline sqlite caching"]
    },
    {
      title: "REST API Development",
      description: "Designing fast, secure, and well-documented API architectures with express handlers and data sanitization.",
      icon: LayoutTemplate,
      color: "text-primaryBlue",
      bg: "bg-primaryBlue/5",
      features: ["CRUD endpoints", "Middleware auth parsing", "Robust error catching"]
    },
    {
      title: "Database Design",
      description: "Modeling performant databases using MongoDB, PostgreSQL, or MySQL, optimized for query speed and integrity.",
      icon: Database,
      color: "text-emerald-500",
      bg: "bg-emerald-500/5",
      features: ["Index optimizations", "Aggregations & joins", "Data security configurations"]
    },
    {
      title: "UI/UX Implementation",
      description: "Converting high-fidelity design layouts into pixel-perfect responsive HTML, Tailwind CSS, and React components.",
      icon: PenTool,
      color: "text-amber-500",
      bg: "bg-amber-500/5",
      features: ["Glassmorphism themes", "Micro animations", "Fully responsive layouts"]
    }
  ];

  return (
    <section id="services" className="py-24 relative overflow-hidden bg-radial-gradient">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primaryCyan to-primaryPurple">
              Services Offered
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primaryCyan to-primaryPurple mx-auto rounded-full" />
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            Professional software engineering and application architecture services.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="glass-card p-6 sm:p-8 border border-white/5 hover:border-white/10 flex flex-col justify-between relative overflow-hidden group"
              >
                {/* Visual glow element on hover */}
                <div className="absolute -top-12 -right-12 w-24 h-24 bg-gradient-to-br from-primaryCyan/10 to-primaryPurple/10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-300 pointer-events-none" />

                <div>
                  {/* Icon Frame */}
                  <div className={`p-3 rounded-xl w-fit mb-6 ${item.bg} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-6 h-6 ${item.color}`} />
                  </div>

                  <h3 className="text-lg font-bold text-gray-200 mb-3 group-hover:text-primaryCyan transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Features Checklist */}
                <div className="space-y-2 border-t border-white/5 pt-4 mt-auto">
                  {item.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center space-x-2 text-xs text-gray-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-primaryCyan" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
