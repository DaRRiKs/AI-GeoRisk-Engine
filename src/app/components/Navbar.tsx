import { useState } from "react";
import { Shield, Menu, X } from "lucide-react";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#1e2a5e]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-[72px]">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <div className="bg-[#0ea5e9] rounded-[10px] w-10 h-10 flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="font-semibold text-[13px] tracking-[1.95px] uppercase text-[#38bdf8] font-[Inter]">
            AI GeoRisk
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-[14px] text-[#94a3b8] hover:text-white transition-colors font-[Inter]">About</a>
          <a href="#features" className="text-[14px] text-[#94a3b8] hover:text-white transition-colors font-[Inter]">Startup</a>
          <a href="#portfolio" className="text-[14px] text-[#94a3b8] hover:text-white transition-colors font-[Inter]">Projects</a>
        </div>

        {/* CTA buttons */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-[14px] text-[#94a3b8] hover:text-white border border-transparent hover:border-white/20 rounded-lg transition-all font-[Inter]"
          >
            GitHub
          </a>
          <a
            href="#contact"
            className="px-5 py-2.5 bg-[#0ea5e9] hover:bg-[#0284c7] text-white text-[14px] rounded-lg transition-colors font-[Inter]"
          >
            Contact Me
          </a>
        </div>

        {/* Mobile menu */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#1e2a5e] border-t border-white/10 px-6 py-4 flex flex-col gap-4">
          <a href="#about" className="text-[14px] text-[#94a3b8] hover:text-white font-[Inter]" onClick={() => setMobileOpen(false)}>About</a>
          <a href="#features" className="text-[14px] text-[#94a3b8] hover:text-white font-[Inter]" onClick={() => setMobileOpen(false)}>Startup</a>
          <a href="#portfolio" className="text-[14px] text-[#94a3b8] hover:text-white font-[Inter]" onClick={() => setMobileOpen(false)}>Projects</a>
          <a href="https://github.com" className="text-[14px] text-[#94a3b8] hover:text-white font-[Inter]">GitHub</a>
          <a href="#contact" className="px-5 py-2.5 bg-[#0ea5e9] text-white text-[14px] rounded-lg text-center font-[Inter]" onClick={() => setMobileOpen(false)}>Contact Me</a>
        </div>
      )}
    </nav>
  );
}
