import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-gray-950/40 backdrop-blur-md relative overflow-hidden">
      
      {/* Visual top border line neon glow */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primaryCyan/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 text-center relative z-10">
        
        {/* Call-to-Action */}
        <div className="mb-8 max-w-xl mx-auto">
          <h3 className="text-base sm:text-lg font-bold text-gray-200">
            Let's build something remarkable together.
          </h3>
          <p className="text-xs sm:text-sm text-primaryCyan mt-2 font-semibold tracking-wide uppercase">
            ⚡ Currently Open to Internships, Freelance Projects, and Full-Time Opportunities
          </p>
        </div>

        {/* Footer social icons */}
        <div className="flex justify-center space-x-5 mb-8">
          <a
            href="https://github.com/kiranlondhe432005"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-primaryCyan transition-colors"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com/in/kiran-londhe-182385352"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-primaryPurple transition-colors"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="mailto:kiranlondhe0143@gmail.com"
            className="text-gray-500 hover:text-primaryBlue transition-colors"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>

        {/* Branding & Copyright */}
        <div className="text-xs text-gray-500 space-y-1">
          <p className="font-medium">
            Designed and Developed by <span className="text-gray-400 font-semibold">Kiran Londhe</span>
          </p>
          <p>
            &copy; {currentYear} | All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
