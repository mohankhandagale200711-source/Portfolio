import { useState } from "react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="relative z-30 pt-6 px-4 sm:px-8 max-w-7xl mx-auto w-full flex items-center justify-between font-sans">
      {/* Monogram Logo (Top Left) */}
      <a href="#home" className="flex items-center gap-1 group">
        <div className="w-11 h-11 bg-[#0D4843] text-[#F4EFEA] rounded-full flex items-center justify-center font-syne font-extrabold text-xl tracking-tighter shadow-md group-hover:scale-105 transition-transform duration-300">
          MK
        </div>
        <span className="font-syne font-bold text-2xl tracking-tight text-[#0D4843] group-hover:opacity-80 transition-opacity">
          .
        </span>
      </a>

      {/* Floating Glassmorphic Navigation Pill (Top Center) */}
      <nav className="hidden md:flex items-center gap-8 bg-white/70 backdrop-blur-md px-8 py-3 rounded-full border border-white/60 shadow-sm">
        <a
          href="#home"
          className="text-sm font-semibold tracking-wide text-[#0D4843] hover:text-black transition-colors"
        >
          Home
        </a>
        <a
          href="#works"
          className="text-sm font-semibold tracking-wide text-[#0D4843] hover:text-black transition-colors"
        >
          My Work
        </a>
        <a
          href="#passionate"
          className="text-sm font-semibold tracking-wide text-[#0D4843] hover:text-black transition-colors"
        >
          About
        </a>
        <a
          href="#workstation"
          className="text-sm font-semibold tracking-wide text-[#0D4843] hover:text-black transition-colors"
        >
          Workstation
        </a>
        <a
          href="#contact"
          className="text-sm font-semibold tracking-wide text-[#0D4843] hover:text-black transition-colors"
        >
          Contact
        </a>
      </nav>

      {/* Social Links (Top Right) */}
      <div className="hidden lg:flex items-center gap-5 text-xs font-bold tracking-widest text-[#0D4843]/80 uppercase">
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noreferrer"
          className="hover:text-[#0D4843] transition-colors"
        >
          Facebook
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          className="hover:text-[#0D4843] transition-colors"
        >
          Instagram
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noreferrer"
          className="hover:text-[#0D4843] transition-colors"
        >
          Twitter
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noreferrer"
          className="hover:text-[#0D4843] transition-colors"
        >
          LinkedIn
        </a>
      </div>

      {/* Mobile Hamburger Toggle */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="md:hidden p-2 text-[#0D4843] focus:outline-none"
        aria-label="Toggle menu"
      >
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {mobileMenuOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="absolute top-20 left-4 right-4 bg-[#F4EFEA] border border-[#0D4843]/20 shadow-xl rounded-2xl p-6 flex flex-col gap-4 z-40 md:hidden font-syne">
          <a
            href="#home"
            onClick={() => setMobileMenuOpen(false)}
            className="text-lg font-bold text-[#0D4843]"
          >
            Home
          </a>
          <a
            href="#works"
            onClick={() => setMobileMenuOpen(false)}
            className="text-lg font-bold text-[#0D4843]"
          >
            My Work
          </a>
          <a
            href="#passionate"
            onClick={() => setMobileMenuOpen(false)}
            className="text-lg font-bold text-[#0D4843]"
          >
            About
          </a>
          <a
            href="#workstation"
            onClick={() => setMobileMenuOpen(false)}
            className="text-lg font-bold text-[#0D4843]"
          >
            Workstation
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="text-lg font-bold text-[#0D4843]"
          >
            Contact
          </a>
          <div className="pt-4 border-t border-[#0D4843]/20 flex flex-wrap gap-4 text-xs font-bold text-[#0D4843]">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">FACEBOOK</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">INSTAGRAM</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">TWITTER</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">LINKEDIN</a>
          </div>
        </div>
      )}
    </header>
  );
}
