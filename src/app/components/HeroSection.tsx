import { ArrowRight, TrendingUp, TrendingDown, Activity } from "lucide-react";

function MiniSparkline({ color, trend }: { color: string; trend: "up" | "down" }) {
  const points = trend === "up"
    ? "0,20 10,18 20,15 30,16 40,12 50,8 60,10 70,5"
    : "0,5 10,8 20,6 30,12 40,14 50,16 60,13 70,18";
  return (
    <svg width="74" height="26" viewBox="0 0 74 26" fill="none">
      <polyline
        points={points}
        stroke={color}
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AnalyticsCard({
  title,
  value,
  change,
  status,
  trend,
}: {
  title: string;
  value: string;
  change: string;
  status: "high" | "warning" | "stable";
  trend: "up" | "down";
}) {
  const statusConfig = {
    high: { bg: "bg-[#dc4a5a]/10", text: "text-[#dc4a5a]", border: "border-[#dc4a5a]/30", label: "High Risk", color: "#dc4a5a" },
    warning: { bg: "bg-[#eab308]/10", text: "text-[#eab308]", border: "border-[#eab308]/30", label: "Warning", color: "#eab308" },
    stable: { bg: "bg-[#22c55e]/10", text: "text-[#22c55e]", border: "border-[#22c55e]/30", label: "Stable", color: "#22c55e" },
  };
  const s = statusConfig[status];

  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 hover:border-[#0ea5e9]/30 transition-all">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[12px] text-[#94a3b8] font-[Inter] uppercase tracking-wider">{title}</span>
        <span className={`${s.bg} ${s.text} border ${s.border} text-[11px] px-2.5 py-0.5 rounded-full font-medium font-[Inter]`}>
          {s.label}
        </span>
      </div>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[28px] font-bold text-white font-[Inter]">{value}</p>
          <div className="flex items-center gap-1 mt-1">
            {trend === "up" ? (
              <TrendingUp className="w-3.5 h-3.5 text-[#dc4a5a]" />
            ) : (
              <TrendingDown className="w-3.5 h-3.5 text-[#22c55e]" />
            )}
            <span className={`text-[12px] font-medium font-[Inter] ${trend === "up" ? "text-[#dc4a5a]" : "text-[#22c55e]"}`}>
              {change}
            </span>
          </div>
        </div>
        <MiniSparkline color={s.color} trend={trend} />
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="bg-[#1e2a5e] relative overflow-hidden">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Activity className="w-4 h-4 text-[#0ea5e9]" />
              <span className="text-[12px] text-[#0ea5e9] font-semibold uppercase tracking-[2px] font-[Inter]">
                Predictive Intelligence Platform
              </span>
            </div>
            <h1 className="text-[40px] lg:text-[52px] font-extrabold text-white leading-[1.1] mb-6 font-[Inter]">
              Data-Driven Diplomacy:{" "}
              <span className="text-[#38bdf8]">Predicting Geopolitical Risks</span>{" "}
              with AI
            </h1>
            <p className="text-[16px] lg:text-[17px] text-[#94a3b8] leading-[1.7] mb-8 max-w-lg font-[Inter]">
              Fusing international relations expertise with predictive data models to
              provide real-time geopolitical risk assessments. Transform raw intelligence
              into actionable strategic insights.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-7 py-3.5 bg-[#0ea5e9] hover:bg-[#0284c7] text-white rounded-lg transition-colors flex items-center gap-2 font-[Inter] text-[15px]">
                Book a Demo
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="px-7 py-3.5 border border-white/20 text-white hover:bg-white/5 rounded-lg transition-colors font-[Inter] text-[15px]">
                Learn More
              </button>
            </div>
          </div>

          {/* Right - Dashboard mockup */}
          <div className="space-y-4">
            <AnalyticsCard
              title="Global Risk Index"
              value="78.4"
              change="+3.2%"
              status="high"
              trend="up"
            />
            <div className="grid grid-cols-2 gap-4">
              <AnalyticsCard
                title="EMEA Stability"
                value="32.1"
                change="-1.8%"
                status="warning"
                trend="down"
              />
              <AnalyticsCard
                title="APAC Score"
                value="54.7"
                change="-0.5%"
                status="stable"
                trend="down"
              />
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[12px] text-[#94a3b8] font-[Inter] uppercase tracking-wider">Live Event Feed</span>
                <span className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse" />
              </div>
              <div className="space-y-2">
                {[
                  { text: "Trade sanctions update — Eastern Europe", time: "2m ago", color: "#dc4a5a" },
                  { text: "Diplomatic summit scheduled — G20", time: "14m ago", color: "#eab308" },
                  { text: "Stability report published — ASEAN", time: "1h ago", color: "#22c55e" },
                ].map((event, i) => (
                  <div key={i} className="flex items-center gap-3 py-1.5">
                    <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: event.color }} />
                    <span className="text-[13px] text-[#cbd5e1] font-[Inter] flex-1">{event.text}</span>
                    <span className="text-[11px] text-[#64748b] font-[Inter] shrink-0">{event.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
