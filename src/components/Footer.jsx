export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#E6DFD4] pt-12 sm:pt-16 pb-8 sm:pb-12 px-4 sm:px-8 border-t border-[#0D4843]/10 font-sans">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 pb-10 sm:pb-16 border-b border-[#0D4843]/10 items-start">
          {/* Left Column: Email Box */}
          <div className="lg:col-span-7 space-y-3 max-w-full overflow-hidden">
            <span className="text-[10px] font-bold tracking-widest text-[#0D4843]/60 uppercase block">
              EMAIL ME FOR QUICK CONVERSATION
            </span>
            <a
              href="mailto:mohankhandagale200711@gmail.com"
              className="text-base sm:text-2xl md:text-3xl lg:text-2xl xl:text-3xl font-black font-syne text-[#0D4843] hover:text-[#1F6B64] transition-colors tracking-tight inline-block border-b-2 border-[#0D4843] pb-1 max-w-full break-all sm:break-normal"
            >
              mohankhandagale200711<wbr />@gmail.com
            </a>
          </div>

          {/* Right Columns: Quick Links, Address, Follow */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8">
            {/* Quick Links */}
            <div className="space-y-3 sm:space-y-4">
              <h4 className="text-xs font-black font-syne text-[#0D4843] uppercase tracking-widest">
                QUICK LINKS
              </h4>
              <ul className="space-y-2 text-xs font-semibold text-[#0D4843]/80 uppercase tracking-wider">
                <li><a href="#home" className="hover:text-[#0D4843] transition-colors">HOME</a></li>
                <li><a href="#works" className="hover:text-[#0D4843] transition-colors">WORKS</a></li>
                <li><a href="#passionate" className="hover:text-[#0D4843] transition-colors">ABOUT ME</a></li>
                <li><a href="#workstation" className="hover:text-[#0D4843] transition-colors">WORKSTATION</a></li>
              </ul>
            </div>

            {/* Follow */}
            <div className="space-y-3 sm:space-y-4 sm:order-3">
              <h4 className="text-xs font-black font-syne text-[#0D4843] uppercase tracking-widest">
                FOLLOW
              </h4>
              <ul className="space-y-2 text-xs font-semibold text-[#0D4843]/80 uppercase tracking-wider">
                <li><a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-[#0D4843]">FACEBOOK</a></li>
                <li><a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#0D4843]">INSTAGRAM</a></li>
                <li><a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-[#0D4843]">LINKEDIN</a></li>
              </ul>
            </div>

            {/* Address */}
            <div className="space-y-3 sm:space-y-4 col-span-2 sm:col-span-1 sm:order-2">
              <h4 className="text-xs font-black font-syne text-[#0D4843] uppercase tracking-widest">
                ADDRESS
              </h4>
              <p className="text-xs font-semibold text-[#0D4843]/80 uppercase tracking-wider leading-relaxed">
                CHH. SAMBHAJINAGAR,<br />
                N2-CIDCO,<br />
                SANTOSHI MATA NAGAR
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-bold text-[#0D4843]/60 uppercase tracking-widest text-center sm:text-left">
          <p>© {new Date().getFullYear()} MOHAN KHANDAGALE. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-4">
            <a href="#home" className="hover:text-[#0D4843]">BACK TO TOP ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
