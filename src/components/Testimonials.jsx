import { useState, useEffect } from "react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  const testimonials = [
    {
      quote: "Kiran demonstrated exceptional engineering and architectural skills during his project terms. His ability to implement clean MERN structures and connect real-time sockets was highly impressive.",
      name: "Rajesh Kulkarni",
      role: "Senior Engineering Mentor",
      company: "Skillected Pvt. Ltd.",
      initials: "RK"
    },
    {
      quote: "Highly diligent and focused. Kiran's performance in academic labs and B.E. exhibitions stands out. He exhibits great problem-solving capabilities and a strong grasp of Flutter mobile architectures.",
      name: "Dr. Ananya Sharma",
      role: "Professor & HOD (Computer Engineering)",
      company: "Ajeenkya DY Patil SOE",
      initials: "AS"
    },
    {
      quote: "Excellent communication skills and strong technical competencies. Kiran resolved complex API integrations and improved mobile app screen loads. A highly recommended developer for full stack roles.",
      name: "Vikram Malhotra",
      role: "Project Manager",
      company: "Careasa Healthcare",
      initials: "VM"
    }
  ];

  useEffect(() => {
    const slideTimer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(slideTimer);
  }, [activeIdx]);

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-radial-gradient">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primaryCyan to-primaryPurple">
              Testimonials
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primaryCyan to-primaryPurple mx-auto rounded-full" />
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            Feedback and professional recommendations from mentors, supervisors, and academic advisors.
          </p>
        </div>

        {/* Testimonial Slider Container */}
        <div className="relative max-w-3xl mx-auto">
          
          <div className="glass-card p-8 sm:p-10 border border-white/5 relative overflow-hidden text-center flex flex-col items-center">
            
            {/* Quote Icon Background */}
            <Quote className="w-16 h-16 text-primaryCyan/10 absolute top-4 left-6 pointer-events-none" />

            <p className="text-gray-300 text-sm sm:text-base italic leading-relaxed mb-8 relative z-10">
              "{testimonials[activeIdx].quote}"
            </p>

            {/* User Details */}
            <div className="flex items-center space-x-3 text-left">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primaryCyan to-primaryPurple flex items-center justify-center text-white font-bold text-sm shadow-md">
                {testimonials[activeIdx].initials}
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-200">{testimonials[activeIdx].name}</h4>
                <p className="text-xs text-gray-400">{testimonials[activeIdx].role} at <span className="text-primaryCyan">{testimonials[activeIdx].company}</span></p>
              </div>
            </div>

          </div>

          {/* Slider Controls */}
          <div className="flex justify-center items-center space-x-4 mt-6">
            <button
              onClick={handlePrev}
              className="p-2.5 rounded-full bg-white/5 border border-white/5 hover:border-white/10 text-gray-400 hover:text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            {/* Indicators */}
            <div className="flex space-x-1.5">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIdx(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    activeIdx === idx ? "w-6 bg-primaryCyan" : "bg-white/10 hover:bg-white/25"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-2.5 rounded-full bg-white/5 border border-white/5 hover:border-white/10 text-gray-400 hover:text-white transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
