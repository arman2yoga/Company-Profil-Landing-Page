import { Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import ansenLogo from "../../imports/ANSEN-logo.png";

const quickLinks = [
  { label: "About Us", href: "#about" },
  { label: "Products & Commodities", href: "#products" },
  { label: "Core Services", href: "#services" },
  { label: "Quality Assurance", href: "#quality" },
  { label: "Request a Quote", href: "#contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Trade", href: "#" },
  { label: "Cookie Policy", href: "#" },
];

export function Footer() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0a1628] text-white">
      {/* CTA band */}
      <div className="bg-[#CC0001] py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-bold text-xl mb-1">
              Ready to Source from Indonesia?
            </div>
            <div className="text-white/80 text-sm">
              Join 100+ global buyers who trust ANSEN Global for
              verified commodities.
            </div>
          </div>
          <button
            onClick={() => handleNav("#contact")}
            className="shrink-0 flex items-center gap-2 bg-white text-[#CC0001] hover:bg-gray-100 px-7 py-3 rounded font-bold transition-colors"
          >
            Request a Quote <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="mb-4">
            <img
              src={ansenLogo}
              alt="ANSEN Global"
              //className="h-8 w-auto object-contain brightness-0 invert"
            />
          </div>
          <p className="text-white/50 text-sm leading-relaxed mb-4">
            Indonesia's verified B2B export partner.
            Quality-controlled commodities, complete
            documentation, reliable logistics.
          </p>
          <div className="flex items-center gap-2 text-xs text-white/40">
            <span className="w-2 h-2 bg-green-400 rounded-full" />
            CV Amanah Sukses Sentosa — Est. 2020
          </div>
        </div>

        {/* Quick links */}
        <div>
          <div className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-4">
            Quick Links
          </div>
          <ul className="space-y-2">
            {quickLinks.map(({ label, href }) => (
              <li key={label}>
                <button
                  onClick={() => handleNav(href)}
                  className="text-white/60 hover:text-white text-sm transition-colors text-left"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <div className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-4">
            Contact
          </div>
          <div className="space-y-3">
            <div className="flex gap-2.5 text-sm">
              <MapPin className="w-4 h-4 text-[#CC0001] mt-0.5 shrink-0" />
              <span className="text-white/60">
                Jl. Mayjen Sungkono, Gresik, Indonesia 61124
              </span>
            </div>
            <div className="flex gap-2.5 text-sm">
              <Mail className="w-4 h-4 text-[#CC0001] mt-0.5 shrink-0" />
              <span className="text-white/60">
                sales@ansenglobal.com
              </span>
            </div>
            <div className="flex gap-2.5 text-sm">
              <Phone className="w-4 h-4 text-[#CC0001] mt-0.5 shrink-0" />
              <span className="text-white/60">
                +62 813-3113-1286
              </span>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <div className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-4">
            Market Insights
          </div>
          <p className="text-white/50 text-sm mb-3">
            Get Indonesian commodity price updates and trade
            insights delivered monthly.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 bg-white/10 border border-white/20 rounded px-3 py-2 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-[#CC0001]"
            />
            <button className="bg-[#CC0001] hover:bg-[#a80001] px-4 py-2 rounded transition-colors">
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="mt-6">
            <div className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-3">
              Certifications
            </div>
            <div className="flex flex-wrap gap-2">
              {["SGS", "ISO 9001", "HACCP", "BPOM", "FSC"].map(
                (c) => (
                  <span
                    key={c}
                    className="text-xs border border-white/20 text-white/40 px-2.5 py-1 rounded"
                  >
                    {c}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-white/30 text-xs">
            © 2026 CV. Amanah Sukses Sentosa. All rights
            reserved. Registered in Indonesia.
          </div>
          <div className="flex gap-4">
            {legalLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-white/30 hover:text-white/60 text-xs transition-colors"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}