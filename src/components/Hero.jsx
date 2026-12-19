import heroImage from "../assets/mohan.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative z-10 min-h-0 lg:min-h-[90vh] flex flex-col justify-center px-4 sm:px-8 py-8 sm:py-12 max-w-7xl mx-auto w-full overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left / Center Top Typography */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-4 sm:space-y-6 order-2 lg:order-1">
          {/* Greeting Badge */}
          <div className="inline-flex items-center gap-2 px-4 sm:px-5 py-1.5 bg-[#E2D8CC]/70 backdrop-blur-sm rounded-full border border-[#0D4843]/10 text-[11px] sm:text-xs font-bold tracking-widest text-[#0D4843] uppercase shadow-sm">
            <span>HI THERE, I'M MOHAN</span>
          </div>

          {/* Main Giant Editorial Typography */}
          <div className="space-y-1 font-syne leading-[0.95] sm:leading-[0.9] w-full">
            <h1 className="text-[2.1rem] sm:text-6xl md:text-7xl lg:text-8xl font-black text-stroke-teal uppercase tracking-tight">
              FRONT END
            </h1>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <h1 className="text-[2.1rem] sm:text-6xl md:text-7xl lg:text-8xl font-black text-[#0D4843] uppercase tracking-tight">
                DEVELOPER
              </h1>
              {/* Code Icon Tag */}
              <div className="inline-flex items-center justify-center px-3.5 py-2 sm:px-5 sm:py-3 bg-[#0D4843] text-white rounded-xl sm:rounded-2xl shadow-lg border border-white/20 hover:scale-105 transition-transform">
                <span className="font-mono text-lg sm:text-2xl font-bold tracking-tighter">
                  {"</>"}
                </span>
              </div>
            </div>
          </div>

          {/* Bio Description Box */}
          <div className="pt-2 sm:pt-4 max-w-lg">
            <p className="text-xs sm:text-base font-semibold tracking-wide text-[#0D4843]/90 uppercase leading-relaxed font-sans border-l-2 border-[#0D4843] pl-3 sm:pl-4">
              I am a creative front-end developer with a strong focus on motion, layout architecture, and interactive web experiences.
            </p>
          </div>
        </div>

        {/* Right / Center Image Column */}
        <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2">
          <div className="relative w-[240px] h-[290px] sm:w-[340px] sm:h-[420px] lg:w-[380px] lg:h-[460px]">
            {/* Organic Blob Background Shape */}
            <div className="absolute inset-0 bg-[#A2C4BA]/50 blob-shape-1 transform rotate-3 scale-105 transition-transform duration-700 hover:rotate-6"></div>
            <div className="absolute inset-0 bg-[#D4DFDA]/60 blob-shape-2 transform -rotate-3 scale-95"></div>

            {/* Profile Image Cutout */}
            <img
              src={heroImage}
              alt="Mohan Khandagale"
              className="relative z-10 w-full h-full object-cover object-top blob-shape-1 border-4 border-white/80 shadow-2xl transition-all duration-500 hover:scale-[1.02]"
            />

            {/* Subtle Floating Badge */}
            <div className="absolute -bottom-3 left-0 sm:-bottom-4 sm:-left-4 z-20 bg-white/90 backdrop-blur-md px-3 py-1.5 sm:px-4 sm:py-2 rounded-2xl shadow-lg border border-[#0D4843]/10 flex items-center gap-2">
              <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="text-[11px] sm:text-xs font-bold text-[#0D4843] uppercase tracking-wider">Available for work</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}