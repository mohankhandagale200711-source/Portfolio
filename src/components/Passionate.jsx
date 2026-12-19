import { useState } from "react";
import devWorkingImg from "../assets/dev_working.jpg";

export default function Passionate() {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      title: "UI Animation & Micro-Interactions",
      desc: "Creating physics-based smooth motion, keyframe animations, and intuitive dynamic feedback.",
      tag: "FRONT-END UI",
    },
    {
      title: "Responsive Full-Stack Architecture",
      desc: "Structuring clean React component trees, state hooks, and high-performance layout engines.",
      tag: "REACT & VITE",
    },
    {
      title: "Design System & Typography",
      desc: "Crafting scalable typography scales, harmonious color palettes, and glassmorphic aesthetics.",
      tag: "TAILWIND & CSS3",
    },
  ];

  return (
    <section id="passionate" className="relative z-10 py-12 sm:py-24 px-4 sm:px-8 max-w-7xl mx-auto w-full font-sans">
      {/* Title & Floating Thumbnail Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center mb-10 sm:mb-16">
        <div className="lg:col-span-8">
          <h2 className="text-[1.95rem] sm:text-6xl md:text-7xl lg:text-8xl font-black font-syne text-stroke-teal uppercase tracking-tight leading-[0.95] sm:leading-[0.9]">
            PASSIONATE
          </h2>
          <h2 className="text-[1.95rem] sm:text-6xl md:text-7xl lg:text-8xl font-black font-syne text-[#0D4843] uppercase tracking-tight leading-[0.95] sm:leading-[0.9] mt-1">
            ABOUT DEVELOPMENT
          </h2>
        </div>

        {/* Top Right Photo Thumbnail + Storytelling Subtext */}
        <div className="lg:col-span-4 flex items-center gap-3 sm:gap-4 bg-white/60 backdrop-blur-md p-3.5 sm:p-4 rounded-3xl border border-[#0D4843]/10 shadow-sm">
          <img
            src={devWorkingImg}
            alt="Mohan coding"
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover shadow-md flex-shrink-0"
          />
          <p className="text-[10px] sm:text-[11px] font-bold tracking-wider text-[#0D4843] uppercase leading-tight">
            INNOVATION AND STORYTELLING INFUSED ABOUT CONCEPTIONS AND CREATING INTERACTIVE EXPERIENCES.
          </p>
        </div>
      </div>

      {/* Floating Cards Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-stretch">
        {/* Left Mint Work Experience Card */}
        <div className="md:col-span-4 bg-[#CFE6DF] rounded-3xl p-6 sm:p-8 flex flex-col justify-between border border-[#0D4843]/10 shadow-sm hover:shadow-md transition-shadow">
          <div className="space-y-4">
            {/* Vector Badge */}
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#0D4843] shadow-sm">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 className="text-xl font-black font-syne text-[#0D4843] uppercase tracking-wide">
              WORK EXPERIENCE
            </h3>
            <p className="text-xs font-semibold text-[#0D4843]/90 uppercase leading-relaxed tracking-wider">
              MOHAN IS A POLYTECHNIC DIPLOMA STUDENT IN COMPUTER SCIENCE ENGINEERING (CSE), SPECIALIZING IN FRONT-END WEB APPLICATION DEVELOPMENT AND FULL-STACK ENGINEERING.
            </p>
          </div>

          <div className="mt-8 pt-4 border-t border-[#0D4843]/10 flex items-center justify-between text-[11px] font-bold text-[#0D4843] uppercase tracking-widest">
            <span>EXPERIENCE // 2026</span>
            <span className="w-2 h-2 rounded-full bg-[#0D4843]"></span>
          </div>
        </div>

        {/* Center Navy Interactive Slider Card */}
        <div className="md:col-span-5 bg-[#13233C] text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xl border border-white/10 relative overflow-hidden group">
          <div className="relative z-10 space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-widest text-emerald-400 uppercase">
                {slides[activeSlide].tag}
              </span>
              <span className="text-xs font-mono font-bold text-white/60">
                0{activeSlide + 1} / 0{slides.length}
              </span>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 space-y-3 min-h-[140px]">
              <h4 className="text-lg font-extrabold font-syne tracking-wide text-white uppercase">
                {slides[activeSlide].title}
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                {slides[activeSlide].desc}
              </p>
            </div>
          </div>

          {/* Interactive Arrow Slider Controls */}
          <div className="relative z-10 mt-8 flex items-center justify-between pt-4 border-t border-white/10">
            <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">
              FEATURED CAPABILITY
            </span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors font-bold text-sm"
                aria-label="Previous slide"
              >
                ‹
              </button>
              <button
                onClick={() => setActiveSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors font-bold text-sm"
                aria-label="Next slide"
              >
                ›
              </button>
            </div>
          </div>
        </div>

        {/* Right Minimalist Inspiration Card */}
        <div className="md:col-span-3 bg-[#EBE4DA] rounded-3xl p-6 sm:p-8 flex flex-col justify-between border border-[#0D4843]/10 shadow-sm">
          <div className="space-y-4">
            <p className="text-xs font-semibold text-[#0D4843]/90 uppercase leading-relaxed tracking-wider">
              AN ADEPT OF SCANDINAVIAN CULTURE AND LIFESTYLE, HE DRAWS DAILY INSPIRATION FROM THEIR MINIMALIST PHILOSOPHY AND HAS DEVELOPED CLEAN INTERACTIVE DESIGNS.
            </p>
          </div>

          <div className="mt-8">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#0D4843] text-xs font-bold rounded-full shadow-sm hover:bg-[#0D4843] hover:text-white transition-all w-full justify-center font-syne tracking-wider"
            >
              VIEW ALL ➔
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
