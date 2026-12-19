import { useState } from "react";

export default function ContactModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Web Development",
    message: "",
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#F4EFEA] rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-8 relative border border-[#0D4843]/20 shadow-2xl font-sans animate-in fade-in zoom-in duration-300">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0D4843] text-white flex items-center justify-center hover:scale-110 transition-transform font-bold"
        >
          ✕
        </button>

        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto text-3xl">
              ✓
            </div>
            <h3 className="text-2xl font-black font-syne text-[#0D4843] uppercase">
              REQUEST SENT!
            </h3>
            <p className="text-sm font-medium text-[#0D4843]/80">
              Thank you for reaching out, Mohan will review your message and respond shortly.
            </p>
          </div>
        ) : (
          <div>
            <span className="text-xs font-bold tracking-widest text-[#0D4843]/70 uppercase pr-10 block">
              LET'S COLLABORATE
            </span>
            <h3 className="text-2xl sm:text-3xl font-black font-syne text-[#0D4843] uppercase mt-1 pr-10">
              SEND A REQUEST
            </h3>
            <p className="text-xs text-[#0D4843]/80 mt-2 font-medium">
              Fill in your project details below to start a conversation.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#0D4843] uppercase tracking-wider mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Smith"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-white/80 border border-[#0D4843]/20 rounded-2xl text-sm focus:outline-none focus:border-[#0D4843] text-[#0D4843]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0D4843] uppercase tracking-wider mb-1">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. alex@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-white/80 border border-[#0D4843]/20 rounded-2xl text-sm focus:outline-none focus:border-[#0D4843] text-[#0D4843]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0D4843] uppercase tracking-wider mb-1">
                  Project Type
                </label>
                <select
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="w-full px-4 py-3 bg-white/80 border border-[#0D4843]/20 rounded-2xl text-sm focus:outline-none focus:border-[#0D4843] text-[#0D4843]"
                >
                  <option>Web Development</option>
                  <option>Front-End Redesign</option>
                  <option>React Web Application</option>
                  <option>Other / Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0D4843] uppercase tracking-wider mb-1">
                  Project Details
                </label>
                <textarea
                  required
                  rows="3"
                  placeholder="Tell me about your project, timeline, or requirements..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-white/80 border border-[#0D4843]/20 rounded-2xl text-sm focus:outline-none focus:border-[#0D4843] text-[#0D4843]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#0D4843] text-white font-syne font-bold text-xs uppercase tracking-widest rounded-2xl shadow-lg hover:bg-[#072926] transition-colors"
              >
                SUBMIT REQUEST ➔
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
