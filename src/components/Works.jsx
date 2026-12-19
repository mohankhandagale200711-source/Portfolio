import { useState } from "react";
import mkmartImg from "../assets/mkmart.png";
import mkmartMockupImg from "../assets/mkmart_mockup.jpg";
import vipusaImg from "../assets/vipusa-agency.png";
import vipusaMockupImg from "../assets/vipusa_mockup.jpg";

export default function Works() {
  const [activeModalProject, setActiveModalProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "MK-MART E-COMMERCE UI",
      category: "E-COMMERCE & FRONT-END UI",
      year: "2026",
      image: mkmartMockupImg,
      detailImage: mkmartImg,
      cardBg: "bg-[#E6DFD5]",
      description:
        "A high-performance responsive e-commerce web platform engineered with React, custom styling, and optimized state management for smooth product checkout flows.",
      github: "https://github.com/mohankhandagale200711-source/mkmart",
      live: "https://mk-mart-user7.onrender.com",
    },
    {
      id: 2,
      title: "VIPUSA INVESTIGATION AGENCY",
      category: "CORPORATE WEB APP & FORM",
      year: "2026",
      image: vipusaMockupImg,
      detailImage: vipusaImg,
      cardBg: "bg-[#F5D6D8]",
      description:
        "A professional corporate agency portal built with React, Vite, and Tailwind CSS. Features automated client inquiry forms powered by EmailJS.",
      github: "https://github.com/mohankhandagale200711-source/vipusa-investigation-agency",
      live: "https://golden-moonbeam-af4cfd.netlify.app",
    },
  ];

  return (
    <section id="works" className="relative z-10 py-12 sm:py-20 px-4 sm:px-8 max-w-7xl mx-auto w-full font-sans">
      {/* Section Header */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-end mb-10 sm:mb-16">
        <div className="md:col-span-6">
          <h2 className="text-5xl sm:text-8xl font-black font-syne text-stroke-teal uppercase tracking-tight">
            WORKS
          </h2>
        </div>
        <div className="md:col-span-6 md:text-right">
          <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#0D4843]/80 uppercase leading-relaxed max-w-md md:ml-auto">
            DURING MY PROFESSIONAL EXPERIENCE, I HAD THE OPPORTUNITY TO WORK ON A WIDE VARIETY OF WEB APPLICATIONS & DIGITAL EXPERIENCES.
          </p>
        </div>
      </div>

      {/* 2 Column Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch max-w-5xl mx-auto">
        {projects.map((project) => (
          <div
            key={project.id}
            className={`${project.cardBg} rounded-3xl p-5 sm:p-8 flex flex-col justify-between shadow-sm border border-[#0D4843]/10 hover:shadow-xl transition-all duration-500 group`}
          >
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl bg-black/5 aspect-[4/3]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div>
                <span className="text-[10px] sm:text-xs font-bold tracking-widest text-[#0D4843]/70 uppercase">
                  {project.category} — {project.year}
                </span>
                <h3 className="text-xl font-black font-syne text-[#0D4843] uppercase mt-1 leading-snug">
                  {project.title}
                </h3>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 pt-4 border-t border-[#0D4843]/10 flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => setActiveModalProject(project)}
                className="text-xs font-bold tracking-wider text-[#0D4843] uppercase hover:underline"
              >
                VIEW DETAILS
              </button>
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 bg-white text-[#0D4843] text-xs font-bold rounded-full shadow-sm hover:bg-[#0D4843] hover:text-white transition-all group-hover:translate-x-1"
              >
                LIVE DEMO ➔
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Project Detail Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#F4EFEA] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-8 relative border border-[#0D4843]/20 shadow-2xl font-sans animate-in fade-in zoom-in duration-300">
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0D4843] text-white flex items-center justify-center hover:scale-110 transition-transform font-bold"
            >
              ✕
            </button>

            <span className="text-[11px] sm:text-xs font-bold tracking-widest text-[#0D4843]/70 uppercase pr-10 block">
              {activeModalProject.category}
            </span>
            <h3 className="text-xl sm:text-3xl font-black font-syne text-[#0D4843] uppercase mt-1 pr-10">
              {activeModalProject.title}
            </h3>

            <div className="mt-6 rounded-2xl overflow-hidden border border-[#0D4843]/10 max-h-[280px]">
              <img
                src={activeModalProject.detailImage || activeModalProject.image}
                alt={activeModalProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="mt-6 text-sm text-[#0D4843]/90 leading-relaxed font-medium">
              {activeModalProject.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={activeModalProject.live}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#0D4843] text-white text-xs font-bold uppercase rounded-full tracking-wider hover:bg-[#072926] transition-colors shadow-md"
              >
                Launch Live App ➔
              </a>
              <a
                href={activeModalProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-white text-[#0D4843] border border-[#0D4843]/30 text-xs font-bold uppercase rounded-full tracking-wider hover:bg-[#0D4843]/10 transition-colors"
              >
                View Source on GitHub
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
