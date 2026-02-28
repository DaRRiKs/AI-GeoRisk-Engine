import { Zap, Brain, BarChart3, Globe, Database, TrendingUp } from "lucide-react";

function FeatureCard({
  title,
  description,
  icon: IconComp,
  badge,
  badgeStatus,
  size = "normal",
  metrics,
}: {
  title: string;
  description: string;
  icon: typeof Zap;
  badge?: string;
  badgeStatus?: "active" | "warning" | "info";
  size?: "normal" | "large";
  metrics?: { label: string; value: string }[];
}) {
  const statusStyles = {
    active: "bg-[#22c55e]/10 text-[#22c55e] border-[#22c55e]/30",
    warning: "bg-[#eab308]/10 text-[#eab308] border-[#eab308]/30",
    info: "bg-[#0ea5e9]/10 text-[#0ea5e9] border-[#0ea5e9]/30",
  };

  return (
    <div
      className={`bg-white rounded-2xl border border-[#e2e8f0] p-7 hover:shadow-lg hover:border-[#0ea5e9]/20 transition-all group ${
        size === "large" ? "row-span-2" : ""
      }`}
    >
      <div className="flex items-start justify-between mb-5">
        <div className="w-12 h-12 bg-[#1e2a5e] rounded-xl flex items-center justify-center group-hover:bg-[#0ea5e9] transition-colors">
          <IconComp className="w-5 h-5 text-white" />
        </div>
        {badge && badgeStatus && (
          <span
            className={`text-[11px] font-medium px-2.5 py-1 rounded-full border font-[Inter] ${statusStyles[badgeStatus]}`}
          >
            {badge}
          </span>
        )}
      </div>
      <h3 className="text-[18px] font-bold text-[#0f172a] mb-3 font-[Inter]">{title}</h3>
      <p className="text-[14px] text-[#64748b] leading-[1.7] font-[Inter]">{description}</p>
      {metrics && (
        <div className="mt-5 pt-5 border-t border-[#e2e8f0] grid grid-cols-2 gap-4">
          {metrics.map((m) => (
            <div key={m.label}>
              <p className="text-[11px] text-[#94a3b8] uppercase tracking-wider font-[Inter]">{m.label}</p>
              <p className="text-[20px] font-bold text-[#0f172a] font-[Inter]">{m.value}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function FeaturesSection() {
  return (
    <section id="features" className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-12">
          <span className="text-[11px] text-[#0ea5e9] font-semibold uppercase tracking-[2.2px] font-[Inter]">
            03 — Core Capabilities
          </span>
          <h2 className="text-[32px] lg:text-[36px] font-bold text-[#0f172a] mt-2 mb-2 font-[Inter]">
            How It Works
          </h2>
          <div className="w-16 h-0.5 bg-[#0ea5e9]" />
        </div>

        {/* Bento grid */}
        <div className="grid md:grid-cols-3 gap-6">
          <FeatureCard
            title="Real-time Event Ingestion"
            description="Continuously monitors global news feeds, social signals, and diplomatic communications to capture emerging geopolitical events as they unfold. Processes over 50,000 data points daily with sub-second latency."
            icon={Zap}
            badge="Active"
            badgeStatus="active"
            size="large"
            metrics={[
              { label: "Data Points/Day", value: "50K+" },
              { label: "Latency", value: "<1s" },
            ]}
          />
          <FeatureCard
            title="Predictive Threat Modeling"
            description="Leverages ensemble ML models to forecast geopolitical instability, trade disruptions, and security threats with 94% accuracy."
            icon={Brain}
            badge="Warning"
            badgeStatus="warning"
            metrics={[
              { label: "Accuracy", value: "94%" },
              { label: "Models", value: "12" },
            ]}
          />
          <FeatureCard
            title="Automated Power BI Reporting"
            description="Generates comprehensive dashboards and executive briefs automatically, delivering stakeholder-ready reports."
            icon={BarChart3}
            badge="Automated"
            badgeStatus="info"
          />
          <FeatureCard
            title="Geospatial Analysis"
            description="Maps risk vectors across geographic regions using satellite data and ground-truth intelligence feeds."
            icon={Globe}
          />
          <FeatureCard
            title="Data Pipeline Orchestration"
            description="End-to-end ETL pipelines built with Apache Airflow, ensuring data freshness and integrity at scale."
            icon={Database}
          />
        </div>
      </div>
    </section>
  );
}
