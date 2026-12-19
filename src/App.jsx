import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Works from "./components/Works";
import Passionate from "./components/Passionate";
import Workstation from "./components/Workstation";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#F4EFEA] text-[#0D4843] overflow-x-hidden selection:bg-[#0D4843] selection:text-white">
      {/* Background Organic Floating SVG Ribbon Lines */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-40">
        <svg
          className="w-full h-full min-h-[4000px]"
          viewBox="0 0 1440 4000"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          {/* Main Continuous Organic Curved Ribbon 1 */}
          <path
            d="M -100 200 C 400 400, 1000 0, 1200 500 C 1400 1000, 200 1200, 500 1800 C 800 2400, 1500 2200, 1000 2900 C 600 3500, 1300 3700, 800 4200"
            stroke="#155D56"
            strokeWidth="2.5"
            strokeDasharray="8 6"
            className="animate-pulseGlow"
          />

          {/* Ribbon 2 */}
          <path
            d="M 1540 100 C 1000 600, 300 400, 100 900 C -100 1400, 1200 1600, 800 2200 C 400 2800, 200 3300, 1200 3800"
            stroke="#9BC2B6"
            strokeWidth="3"
          />

          {/* Loose Accent Loop 3 */}
          <path
            d="M 200 120 C 600 30, 900 300, 700 700 C 500 1100, 1300 1400, 1100 1900 C 900 2400, 300 2600, 600 3200"
            stroke="#A3C7BD"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {/* Main Page Layout Sections */}
      <Navbar />
      <main className="relative z-10 space-y-4 sm:space-y-12">
        <Hero />
        <Works />
        <Passionate />
        <Workstation />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
