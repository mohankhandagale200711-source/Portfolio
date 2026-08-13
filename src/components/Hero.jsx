import heroImage from "../assets/mohan.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative z-10 min-h-[90vh] flex flex-col justify-center px-4 sm:px-8 py-12 max-w-7xl mx-auto w-full overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left / Center Top Typography */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6 order-2 lg:order-1">
          {/* Greeting Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-1.5 bg-[#E2D8CC]/70 backdrop-blur-sm rounded-full border border-[#0D4843]/10 text-xs font-bold tracking-widest text-[#0D4843] uppercase shadow-sm">
            <span>HI THERE, I'M MOHAN</span>
          </div>

          {/* Main Giant Editorial Typography */}
          <div className="space-y-1 font-syne leading-[0.9]">
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-stroke-teal uppercase tracking-tight">
              FRONT END
            </h1>
            <div className="flex flex-wrap items-center gap-4">
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-[#0D4843] uppercase tracking-tight">
                DEVELOPER
              </h1>
              {/* Code Icon Tag */}
              <div className="inline-flex items-center justify-center px-5 py-3 bg-[#0D4843] text-white rounded-2xl shadow-lg border border-white/20 hover:scale-105 transition-transform">
                <span className="font-mono text-2xl font-bold tracking-tighter">
                  {"</>"}
                </span>
              </div>
            </div>
          </div>

          {/* Bio Description Box */}
          <div className="pt-4 max-w-lg">
            <p className="text-sm sm:text-base font-semibold tracking-wide text-[#0D4843]/90 uppercase leading-relaxed font-sans border-l-2 border-[#0D4843] pl-4">
              I am a creative front-end developer with a strong focus on motion, layout architecture, and interactive web experiences.
            </p>
          </div>
        </div>

        {/* Right / Center Image Column */}
        <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2">
          <div className="relative w-[280px] h-[340px] sm:w-[340px] sm:h-[420px] lg:w-[380px] lg:h-[460px]">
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
            <div className="absolute -bottom-4 -left-4 z-20 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg border border-[#0D4843]/10 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="text-xs font-bold text-[#0D4843] uppercase tracking-wider">Available for work</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}