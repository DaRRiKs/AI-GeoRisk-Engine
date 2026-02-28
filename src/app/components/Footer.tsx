import { Shield } from "lucide-react";
import svgPaths from "../../imports/svg-jvx3mv8pc8";

function SocialIcon({ d, href, label }: { d: string; href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#0ea5e9]/20 hover:border-[#0ea5e9]/30 transition-all"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d={d} stroke="#94a3b8" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#0f172a] py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-[#0ea5e9] rounded-[10px] w-8 h-8 flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-[12px] tracking-[1.8px] uppercase text-[#38bdf8] font-[Inter]">
              AI GeoRisk Engine
            </span>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            <SocialIcon d={svgPaths.p14dc0c00} href="https://linkedin.com" label="LinkedIn" />
            <SocialIcon d={svgPaths.pe485a00} href="https://github.com" label="GitHub" />
            <SocialIcon
              d="M1.33333 12V6.66667C1.33333 5.78261 1.68452 4.93477 2.30964 4.30964C2.93477 3.68452 3.78261 3.33333 4.66667 3.33333H11.3333C12.2174 3.33333 13.0652 3.68452 13.6904 4.30964C14.3155 4.93477 14.6667 5.78261 14.6667 6.66667V12M5.33333 7.33333L8 9.33333L10.6667 7.33333"
              href="https://youtube.com"
              label="YouTube"
            />
          </div>

          {/* Copyright */}
          <p className="text-[13px] text-[#64748b] font-[Inter]">
            &copy; 2026 AI GeoRisk Engine. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
