import { useState } from "react";
import { Send } from "lucide-react";

export function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [focused, setFocused] = useState<string | null>(null);

  return (
    <section id="contact" className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-12">
            <span className="text-[11px] text-[#0ea5e9] font-semibold uppercase tracking-[2.2px] font-[Inter]">
              05 — Get in Touch
            </span>
            <h2 className="text-[32px] lg:text-[36px] font-bold text-[#0f172a] mt-2 mb-2 font-[Inter]">
              Initiate a Project
            </h2>
            <div className="w-16 h-0.5 bg-[#0ea5e9] mx-auto mb-4" />
            <p className="text-[15px] text-[#64748b] font-[Inter]">
              Have a data challenge or geopolitical analysis need? Let's discuss how we can work together.
            </p>
          </div>

          {/* Form */}
          <div className="bg-[#f8f9fa] rounded-2xl border border-[#e2e8f0] p-8 lg:p-10">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you for your inquiry! We'll be in touch soon.");
                setFormData({ name: "", email: "", message: "" });
              }}
            >
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {/* Name */}
                <div>
                  <label className="block text-[12px] font-semibold text-[#64748b] uppercase tracking-[1.2px] mb-2 font-[Inter]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    onFocus={() => setFocused("name")}
                    onBlur={() => setFocused(null)}
                    className={`w-full px-4 py-3 rounded-lg border bg-white text-[14px] text-[#0f172a] font-[Inter] outline-none transition-all ${
                      focused === "name" ? "border-[#0ea5e9] ring-2 ring-[#0ea5e9]/20" : "border-[#e2e8f0]"
                    }`}
                  />
                </div>
                {/* Email */}
                <div>
                  <label className="block text-[12px] font-semibold text-[#64748b] uppercase tracking-[1.2px] mb-2 font-[Inter]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    className={`w-full px-4 py-3 rounded-lg border bg-white text-[14px] text-[#0f172a] font-[Inter] outline-none transition-all ${
                      focused === "email" ? "border-[#0ea5e9] ring-2 ring-[#0ea5e9]/20" : "border-[#e2e8f0]"
                    }`}
                  />
                </div>
              </div>

              {/* Message */}
              <div className="mb-8">
                <label className="block text-[12px] font-semibold text-[#64748b] uppercase tracking-[1.2px] mb-2 font-[Inter]">
                  Message
                </label>
                <textarea
                  rows={5}
                  placeholder="Tell us about your project requirements..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  className={`w-full px-4 py-3 rounded-lg border bg-white text-[14px] text-[#0f172a] font-[Inter] outline-none transition-all resize-none ${
                    focused === "message" ? "border-[#0ea5e9] ring-2 ring-[#0ea5e9]/20" : "border-[#e2e8f0]"
                  }`}
                />
              </div>

              <button
                type="submit"
                className="w-full px-7 py-4 bg-[#0ea5e9] hover:bg-[#0284c7] text-white rounded-lg transition-colors flex items-center justify-center gap-2 font-[Inter] text-[15px]"
              >
                Send Inquiry
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
