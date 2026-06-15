import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, FileText, ArrowRight, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [delta, setDelta] = useState(150);

  const toRotate = [
    "Full Stack Developer",
    "MERN Stack Developer",
    "Flutter Developer",
    "React Developer",
    "Software Engineer"
  ];
  const period = 2000;

  useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, delta);

    return () => clearInterval(ticker);
  }, [typedText, delta, isDeleting]);

  const tick = () => {
    let i = loopNum % toRotate.length;
    let fullText = toRotate[i];
    let updatedText = isDeleting
      ? fullText.substring(0, typedText.length - 1)
      : fullText.substring(0, typedText.length + 1);

    setTypedText(updatedText);

    if (isDeleting) {
      setDelta((prevDelta) => prevDelta / 2);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setDelta(period);
    } else if (isDeleting && updatedText === "") {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setDelta(150);
    }
  };

  const handleDownloadResume = () => {
    // Blast confetti!
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#06b6d4", "#8b5cf6", "#3b82f6"]
    });

    // Create a download link
    const link = document.createElement("a");
    link.href = "/kiran_resume_up.pdf";
    link.setAttribute("download", "Kiran_Londhe_Resume.pdf");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background radial glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-primaryCyan/10 rounded-full blur-[80px] sm:blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] sm:w-[550px] h-[350px] sm:h-[550px] bg-primaryPurple/10 rounded-full blur-[100px] sm:blur-[150px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
        {/* Available for Hire Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md animate-pulse-slow">
          <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50" />
          <span className="text-xs font-semibold tracking-wider text-gray-300">
            Open to Opportunities &amp; Internships
          </span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4 leading-tight">
          <span className="text-gray-300">Hi, I'm </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primaryCyan via-primaryPurple to-primaryBlue text-glow-purple">
            Kiran Londhe
          </span>
        </h1>

        {/* Animated Typing Text */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-medium text-gray-400 mb-8 h-12 flex items-center justify-center">
          <span className="text-primaryCyan font-semibold border-r-2 border-primaryCyan/55 pr-1 typing-cursor">
            {typedText}
          </span>
        </h2>

        {/* Paragraph Description */}
        <p className="max-w-2xl text-base sm:text-lg text-gray-400 mb-10 leading-relaxed px-4">
          Passionate Computer Engineering student who enjoys building scalable web and mobile applications. Experienced in developing real-world projects using MERN Stack and Flutter. Skilled in creating responsive user interfaces, REST APIs, authentication systems, and database-driven applications.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full px-4 mb-12">
          <button
            onClick={() => scrollToSection("projects")}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold text-sm bg-gradient-to-r from-primaryCyan via-primaryBlue to-primaryPurple text-white shadow-lg hover:shadow-glassHover hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={handleDownloadResume}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold text-sm bg-white/5 border border-white/10 hover:border-primaryPurple/50 hover:bg-white/10 text-gray-200 hover:text-white shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2"
          >
            <FileText className="w-4 h-4 text-primaryCyan" />
            <span>Download Resume</span>
          </button>

          <button
            onClick={() => scrollToSection("contact")}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold text-sm bg-white/5 border border-white/10 hover:border-primaryCyan/50 hover:bg-white/10 text-gray-200 hover:text-white shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-primaryPurple animate-spin-slow" />
            <span>Contact Me</span>
          </button>
        </div>

        {/* Social Icons */}
        <div className="flex items-center space-x-6">
          <a
            href="https://github.com/kiranlondhe432005"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-primaryCyan hover:border-primaryCyan/30 hover:scale-110 active:scale-95 transition-all duration-200"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com/in/kiran-londhe-182385352"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-primaryPurple hover:border-primaryPurple/30 hover:scale-110 active:scale-95 transition-all duration-200"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="mailto:kiranlondhe0143@gmail.com"
            className="p-3 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-primaryBlue hover:border-primaryBlue/30 hover:scale-110 active:scale-95 transition-all duration-200"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
