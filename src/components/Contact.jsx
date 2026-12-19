import { useState } from "react";
import ContactModal from "./ContactModal";

export default function Contact() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="contact" className="relative z-10 py-12 sm:py-24 px-4 sm:px-8 max-w-7xl mx-auto w-full font-sans">
      <div className="bg-[#EAE2D8] rounded-3xl sm:rounded-[40px] p-6 sm:p-16 border border-[#0D4843]/10 shadow-sm relative overflow-hidden">
        {/* Background organic wave accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0D4843]/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center relative z-10">
          {/* Main Titles */}
          <div className="lg:col-span-8 space-y-1 sm:space-y-2">
            <h2 className="text-[2rem] sm:text-6xl md:text-7xl lg:text-8xl font-black font-syne text-[#0D4843] uppercase tracking-tight leading-[0.95] sm:leading-[0.9]">
              HAVE AN IDEA ?
            </h2>
            <h2 className="text-[2rem] sm:text-6xl md:text-7xl lg:text-8xl font-black font-syne text-stroke-teal uppercase tracking-tight leading-[0.95] sm:leading-[0.9]">
              TELL ME ABOUT IT
            </h2>
          </div>

          {/* Right Column Text & Action Button */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-between space-y-6 sm:space-y-8">
            <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#0D4843]/80 uppercase leading-relaxed lg:text-right">
              I UNDERSTAND THAT YOU MIGHT BE BUSY , BUT ANY ASSISTANCE OR PROJECT YOU COULD PROVIDE WOULD BE GREATLY APPRECIATED.
            </p>

            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto justify-center inline-flex items-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 bg-white text-[#0D4843] font-syne font-extrabold text-xs uppercase tracking-widest rounded-full shadow-lg hover:bg-[#0D4843] hover:text-white transition-all transform hover:scale-105"
            >
              <span>SEND ME A REQUEST</span>
              <span className="text-sm">➔</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Contact Request Modal */}
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
