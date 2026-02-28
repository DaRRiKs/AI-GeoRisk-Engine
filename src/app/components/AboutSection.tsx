import { ImageWithFallback } from "./figma/ImageWithFallback";

const skills = [
  { label: "Python", category: "tech" },
  { label: "Docker", category: "tech" },
  { label: "SQL", category: "tech" },
  { label: "OpenCV", category: "tech" },
  { label: "TensorFlow", category: "tech" },
  { label: "Data Analysis", category: "domain" },
  { label: "Power BI", category: "domain" },
  { label: "Computer Vision", category: "domain" },
  { label: "NLP", category: "domain" },
  { label: "Geopolitical AI", category: "domain" },
  { label: "React", category: "tech" },
  { label: "FastAPI", category: "tech" },
  { label: "PostgreSQL", category: "tech" },
  { label: "AWS", category: "tech" },
];

function SkillBadge({ label, category }: { label: string; category: string }) {
  const istech = category === "tech";
  return (
    <span
      className={`inline-flex items-center px-3.5 py-1.5 rounded-full text-[12px] font-medium font-[Inter] border ${
        istech
          ? "bg-[#ecfeff] text-[#0ea5e9] border-[#a5f3fc]"
          : "bg-[#f0fdf4] text-[#22c55e] border-[#bbf7d0]"
      }`}
    >
      {label}
    </span>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="bg-[#f8f9fa] py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-12">
          <span className="text-[11px] text-[#0ea5e9] font-semibold uppercase tracking-[2.2px] font-[Inter]">
            02 — The Architect
          </span>
          <h2 className="text-[32px] lg:text-[36px] font-bold text-[#0f172a] mt-2 mb-2 font-[Inter]">
            Behind the Engine
          </h2>
          <div className="w-16 h-0.5 bg-[#0ea5e9]" />
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Photo */}
          <div className="lg:col-span-2">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden border border-[#e2e8f0] shadow-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1731951039706-0e793240bb32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkYXRhJTIwc2NpZW50aXN0JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcyMjk1NzA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Data Scientist"
                  className="w-full h-[400px] object-cover"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 bg-[#1e2a5e] text-white rounded-xl px-5 py-3 shadow-xl">
                <p className="text-[11px] uppercase tracking-wider text-[#38bdf8] font-[Inter]">Experience</p>
                <p className="text-[20px] font-bold font-[Inter]">5+ Years</p>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="lg:col-span-3">
            <p className="text-[16px] text-[#64748b] leading-[1.8] mb-6 font-[Inter]">
              A multidisciplinary expert at the crossroads of <strong className="text-[#0f172a]">Computer Science</strong> and{" "}
              <strong className="text-[#0f172a]">Data Analysis</strong>, specializing in applying machine learning and
              predictive modeling to real-world geopolitical challenges. With a foundation in international relations and
              advanced proficiency in AI/ML frameworks, the mission is to transform raw data into strategic, actionable intelligence.
            </p>
            <p className="text-[16px] text-[#64748b] leading-[1.8] mb-8 font-[Inter]">
              From building computer vision systems that digitize technical documentation to creating macroeconomic dashboards
              that track global trade patterns — every project bridges the gap between data science and practical application.
            </p>

            <div>
              <p className="text-[12px] font-semibold text-[#64748b] uppercase tracking-[1.2px] mb-4 font-[Inter]">
                Tech Stack & Expertise
              </p>
              <div className="flex flex-wrap gap-2.5">
                {skills.map((skill) => (
                  <SkillBadge key={skill.label} label={skill.label} category={skill.category} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
