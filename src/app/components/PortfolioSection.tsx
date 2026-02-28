import { ExternalLink } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

function PortfolioCard({
  image,
  title,
  description,
  tags,
}: {
  image: string;
  title: string;
  description: string;
  tags: string[];
}) {
  return (
    <div className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden hover:shadow-xl transition-all group">
      <div className="relative h-[240px] overflow-hidden">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/60 to-transparent" />
      </div>
      <div className="p-6">
        <h3 className="text-[20px] font-bold text-[#0f172a] mb-2 font-[Inter]">{title}</h3>
        <p className="text-[14px] text-[#64748b] leading-[1.7] mb-4 font-[Inter]">{description}</p>
        <div className="flex flex-wrap gap-2 mb-5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="bg-[#ecfeff] text-[#0ea5e9] border border-[#a5f3fc] text-[11px] font-medium px-2.5 py-1 rounded-full font-[Inter]"
            >
              {tag}
            </span>
          ))}
        </div>
        <button className="flex items-center gap-2 text-[14px] text-[#64748b] hover:text-[#0ea5e9] transition-colors font-[Inter] group/btn">
          View Project
          <ExternalLink className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
}

export function PortfolioSection() {
  return (
    <section id="portfolio" className="bg-[#f8f9fa] py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-12">
          <span className="text-[11px] text-[#0ea5e9] font-semibold uppercase tracking-[2.2px] font-[Inter]">
            04 — Applied Research
          </span>
          <h2 className="text-[32px] lg:text-[36px] font-bold text-[#0f172a] mt-2 mb-2 font-[Inter]">
            Applied Data Projects
          </h2>
          <div className="w-16 h-0.5 bg-[#0ea5e9]" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <PortfolioCard
            image="https://images.unsplash.com/photo-1721244654392-9c912a6eb236?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMHNjaGVtYXRpYyUyMHRlY2huaWNhbCUyMGJsdWVwcmludHxlbnwxfHx8fDE3NzIzMDMyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            title="AI Schematic Reader"
            description="Developed an intelligent document processing system using YOLO object detection to digitize and classify complex technical schematics, reducing manual processing time by 85%."
            tags={["Computer Vision", "YOLO", "AI", "Python"]}
          />
          <PortfolioCard
            image="https://images.unsplash.com/photo-1678716193852-e6ca47a46b4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbG9iYWwlMjB0cmFkZSUyMGFuYWx5dGljcyUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NzIzMDMyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            title="Global Trade Analytics"
            description="Built comprehensive macroeconomic dashboards tracking international trade flows, tariff impacts, and supply chain disruptions across 120+ countries using Power BI and Python."
            tags={["Data Analysis", "Power BI", "SQL", "Economics"]}
          />
        </div>
      </div>
    </section>
  );
}
