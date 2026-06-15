import { useEffect, useState } from "react";
import { Terminal, ShieldAlert } from "lucide-react";

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [logText, setLogText] = useState("Initializing kernel modules...");

  useEffect(() => {
    const logs = [
      "Loading Tailwind design configurations...",
      "Resolving MERN stack project repositories...",
      "Configuring Flutter mobile UI assets...",
      "Spinning up Canvas particle physics engine...",
      "Applying glassmorphism styling layers...",
      "Compilation successful. Rendering portfolio..."
    ];

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(onComplete, 400); // short pause at 100%
          return 100;
        }
        
        // Dynamic step speeds
        const step = prev < 30 ? 3 : prev < 70 ? 2 : 1;
        return prev + step;
      });
    }, 25);

    // Update logs based on progress percentage
    const logIndex = Math.min(Math.floor(progress / 18), logs.length - 1);
    setLogText(logs[logIndex]);

    return () => clearInterval(progressInterval);
  }, [progress, onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] bg-darkBg flex flex-col items-center justify-center p-6">
      
      {/* Glow Center */}
      <div className="absolute w-[250px] h-[250px] bg-primaryCyan/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="w-full max-w-md glass-card bg-gray-950/80 border border-white/10 p-6 shadow-2xl relative overflow-hidden">
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-5">
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          </div>
          <span className="text-[10px] font-mono text-gray-500 flex items-center space-x-1">
            <Terminal className="w-3 h-3 text-primaryCyan" />
            <span>sys_loader.sh</span>
          </span>
        </div>

        {/* Compile logs */}
        <div className="font-mono text-xs text-gray-400 space-y-1 mb-6 h-12 overflow-hidden">
          <p className="text-primaryCyan select-none">&gt; sh ./init_portfolio.sh</p>
          <p className="text-gray-300 animate-pulse">{logText}</p>
        </div>

        {/* Progress percent text */}
        <div className="flex justify-between items-center text-xs font-mono text-gray-400 mb-2">
          <span>PROGRESS</span>
          <span className="text-primaryPurple font-bold">{progress}%</span>
        </div>

        {/* Progress bar */}
        <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primaryCyan via-primaryPurple to-primaryBlue transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>

      </div>

    </div>
  );
}
