import { useState } from "react";
import { Mail, Phone, MapPin, Linkedin, Github, Send, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Invalid email format";
    }
    if (!formData.subject.trim()) tempErrors.subject = "Subject is required";
    if (!formData.message.trim()) tempErrors.message = "Message cannot be empty";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Confetti burst!
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#06b6d4", "#8b5cf6", "#3b82f6"]
      });

      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setIsSubmitted(false), 5000);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-radial-gradient">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primaryCyan to-primaryPurple">
              Contact Me
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primaryCyan to-primaryPurple mx-auto rounded-full" />
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            Get in touch for internships, project discussions, or freelance collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          
          {/* Left Column: Contact Details Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Email Card */}
            <div className="glass-card p-6 border border-white/5 flex items-center space-x-4">
              <div className="p-3.5 bg-primaryCyan/10 rounded-2xl">
                <Mail className="w-6 h-6 text-primaryCyan" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Email Address</h4>
                <a href="mailto:kiranlondhe0143@gmail.com" className="text-sm sm:text-base font-semibold text-gray-200 hover:text-primaryCyan mt-1 block">
                  kiranlondhe0143@gmail.com
                </a>
              </div>
            </div>

            {/* Phone Card */}
            <div className="glass-card p-6 border border-white/5 flex items-center space-x-4">
              <div className="p-3.5 bg-primaryPurple/10 rounded-2xl">
                <Phone className="w-6 h-6 text-primaryPurple" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Phone Number</h4>
                <a href="tel:+918459881154" className="text-sm sm:text-base font-semibold text-gray-200 hover:text-primaryPurple mt-1 block">
                  +91 8459881154
                </a>
              </div>
            </div>

            {/* Location Card */}
            <div className="glass-card p-6 border border-white/5 flex items-center space-x-4">
              <div className="p-3.5 bg-emerald-500/10 rounded-2xl">
                <MapPin className="w-6 h-6 text-emerald-500" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Location</h4>
                <span className="text-sm sm:text-base font-semibold text-gray-200 mt-1 block">
                  Pune, Maharashtra, India
                </span>
              </div>
            </div>

            {/* Socials Connection */}
            <div className="glass-card p-6 border border-white/5">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Connect With Me</h4>
              <div className="flex space-x-4">
                <a
                  href="https://linkedin.com/in/kiran-londhe-182385352"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-primaryPurple/15 text-gray-400 hover:text-primaryPurple border border-white/10 hover:border-primaryPurple/30 transition-all duration-200 text-xs font-bold flex items-center space-x-2"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                
                <a
                  href="https://github.com/kiranlondhe432005"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-primaryCyan/15 text-gray-400 hover:text-primaryCyan border border-white/10 hover:border-primaryCyan/30 transition-all duration-200 text-xs font-bold flex items-center space-x-2"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7 glass-card p-8 border border-white/5 relative">
            
            {isSubmitted && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm flex items-center space-x-2 animate-pulse-slow">
                <Sparkles className="w-5 h-5 shrink-0" />
                <span>Thank you! Your message has been sent successfully.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your Name"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-primaryCyan focus:outline-none text-sm text-gray-200 transition-all"
                  />
                  {errors.name && <span className="text-[10px] text-rose-500 mt-1 block pl-1">{errors.name}</span>}
                </div>

                {/* Email */}
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Your Email"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-primaryCyan focus:outline-none text-sm text-gray-200 transition-all"
                  />
                  {errors.email && <span className="text-[10px] text-rose-500 mt-1 block pl-1">{errors.email}</span>}
                </div>
              </div>

              {/* Subject */}
              <div className="relative">
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Subject"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-primaryCyan focus:outline-none text-sm text-gray-200 transition-all"
                />
                {errors.subject && <span className="text-[10px] text-rose-500 mt-1 block pl-1">{errors.subject}</span>}
              </div>

              {/* Message */}
              <div className="relative">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Your Message"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-primaryCyan focus:outline-none text-sm text-gray-200 transition-all resize-none"
                />
                {errors.message && <span className="text-[10px] text-rose-500 mt-1 block pl-1">{errors.message}</span>}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-primaryCyan to-primaryPurple hover:shadow-glassHover font-bold text-sm text-white flex items-center justify-center space-x-2 transition-all active:scale-[0.98]"
              >
                <span>Send Message</span>
                <Send className="w-4 h-4" />
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
