export default function Workstation() {
  return (
    <section id="workstation" className="relative z-10 py-12 sm:py-24 px-4 sm:px-8 max-w-7xl mx-auto w-full font-sans">
      {/* Background Giant Stacked Section Title */}
      <div className="relative mb-6 sm:mb-8 text-left select-none">
        <h2 className="text-[3.1rem] sm:text-8xl md:text-9xl lg:text-[10.5rem] font-black font-syne text-stroke-teal uppercase tracking-tight leading-[0.85] sm:leading-[0.82]">
          WORK
        </h2>
        <h2 className="text-[3.1rem] sm:text-8xl md:text-9xl lg:text-[10.5rem] font-black font-syne text-[#0D4843] uppercase tracking-tight leading-[0.85] sm:leading-[0.82] -mt-1.5 sm:-mt-6 lg:-mt-10">
          STATION
        </h2>
      </div>

      {/* Grid Layout of Gear Cards tailored to Polytechnic CSE Student */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-8 items-stretch relative z-10">
        {/* Card 1: Top Left Text - Academic CSE Intro */}
        <div className="md:col-span-4 bg-[#E8E1D7] rounded-3xl p-6 flex flex-col justify-between border border-[#0D4843]/10 shadow-sm">
          <div className="space-y-3">
            <span className="text-[10px] font-bold tracking-widest text-[#0D4843]/60 uppercase">
              POLYTECHNIC CSE DIPLOMA
            </span>
            <p className="text-xs font-semibold text-[#0D4843] uppercase leading-relaxed tracking-wider">
              POLYTECHNIC STUDENT IN COMPUTER SCIENCE ENGINEERING (CSE), BUILDING MODERN WEB APPLICATIONS, DATA STRUCTURES, AND FULL-STACK SYSTEMS.
            </p>
          </div>
          <div className="mt-6 font-mono text-[10px] text-[#0D4843]/50 uppercase tracking-widest">
            // LAB STATUS: ACTIVE STUDENT
          </div>
        </div>

        {/* Card 2: Top Center Student Tech Dashboard */}
        <div className="md:col-span-4 bg-[#DCE4EC] rounded-3xl p-6 flex flex-col justify-between border border-[#0D4843]/10 shadow-sm hover:shadow-md transition-shadow">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 bg-[#0D4843] text-white text-[10px] font-bold rounded-full uppercase tracking-wider">
                STUDENT TECH
              </span>
              <span className="text-xs font-bold text-[#0D4843]">React + Vite</span>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-white/60 space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500"></span>
              </div>
              <p className="text-xs font-mono font-medium text-slate-700 break-words">
                const cseStudent = {'{'} course: "Polytechnic CSE", focus: "Web UI & Systems" {'}'};
              </p>
            </div>
          </div>
          <span className="mt-4 text-[10px] font-bold tracking-widest text-[#0D4843]/60 uppercase">
            FRAMEWORK & STACK DASHBOARD
          </span>
        </div>

        {/* Card 3: Top Right CSE Skills & Tools */}
        <div className="md:col-span-4 bg-[#D1E8E2] rounded-3xl p-6 flex flex-col justify-between border border-[#0D4843]/10 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#0D4843] shadow-sm font-mono text-xl font-bold">
              {"</>"}
            </div>
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-[#0D4843] text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">C++</div>
              <div className="w-8 h-8 rounded-full bg-[#1F6B64] text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">JS</div>
              <div className="w-8 h-8 rounded-full bg-emerald-700 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">React</div>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs font-semibold text-[#0D4843] uppercase leading-relaxed tracking-wider">
              PRACTICAL LAB PROJECTS APPLYING DATA STRUCTURES, OBJECT-ORIENTED PROGRAMMING, AND MODERN FRONT-END FRAMEWORKS.
            </p>
          </div>
        </div>

        {/* Card 4: Bottom Left Dark Navy Card - Student Workstation */}
        <div className="md:col-span-4 bg-[#13233C] text-white rounded-3xl p-6 flex flex-col justify-between shadow-xl border border-white/10">
          <div className="space-y-4">
            <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 text-[10px] font-bold rounded-full uppercase tracking-wider inline-block">
              STUDENT ENVIRONMENT
            </span>
            <h4 className="text-2xl font-black font-syne uppercase tracking-wider text-white">
              POLYTECHNIC CSE DEVELOPER
            </h4>
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10 text-xs text-slate-300 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-emerald-400">
                <span>⚡ Practical Lab Setup</span>
                <span>VS Code + Git</span>
              </div>
              <p>Personal laptop workstation configured with VS Code, Git CLI, Chrome DevTools, and Netlify deployment pipelines.</p>
            </div>
          </div>
          <div className="mt-6 flex items-center justify-between text-[10px] font-bold tracking-widest text-slate-400 uppercase">
            <span>MOHAN // POLYTECHNIC CSE</span>
            <span>2026</span>
          </div>
        </div>

        {/* Card 5: Bottom Center Text Box - Favourite Dev Gears */}
        <div className="md:col-span-4 bg-[#EBE4DA] rounded-3xl p-6 flex flex-col justify-between border border-[#0D4843]/10 shadow-sm">
          <div className="space-y-3">
            <h4 className="text-lg font-black font-syne text-[#0D4843] uppercase tracking-wide">
              FAVOURITE DEV GEARS
            </h4>
            <p className="text-xs font-semibold text-[#0D4843]/90 uppercase leading-relaxed tracking-wider">
              VS CODE EXTENSIONS, REACT HOOKS, TAILWIND CSS, GIT WORKFLOWS, AND RAPID VITE BUILD TOOLS FOR EFFICIENT DEVELOPMENT.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#0D4843]/10 text-[10px] font-bold text-[#0D4843]/60 uppercase tracking-widest">
            PRACTICAL LAB WORK & DEPLOYMENTS ⚡
          </div>
        </div>

        {/* Card 6: Bottom Right Code Snippet Card */}
        <div className="md:col-span-4 bg-[#DCE7F0] rounded-3xl p-6 flex flex-col justify-between border border-[#0D4843]/10 shadow-sm">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-widest text-[#0D4843]/70 uppercase">
                CSE LAB CODE EDITOR
              </span>
              <span className="text-xl">💡</span>
            </div>
            <div className="bg-[#0D4843] text-emerald-300 rounded-2xl p-4 font-mono text-xs shadow-inner space-y-1 overflow-x-auto">
              <div className="text-slate-400">// App.jsx</div>
              <div><span className="text-pink-400">import</span> React <span className="text-pink-400">from</span> <span className="text-amber-200">'react'</span>;</div>
              <div><span className="text-pink-400">export default function</span> <span className="text-emerald-400">App</span>() {'{'}</div>
              <div className="text-white pl-4">return &lt;<span className="text-emerald-400">Portfolio</span> /&gt;;</div>
              <div>{'}'}</div>
            </div>
          </div>
          <div className="mt-4 text-[10px] font-bold text-[#0D4843]/60 uppercase tracking-widest">
            C++ // JAVASCRIPT // REACT // GIT
          </div>
        </div>
      </div>
    </section>
  );
}
