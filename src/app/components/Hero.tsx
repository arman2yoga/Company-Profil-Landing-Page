import { ArrowRight, Shield, Globe, Award } from "lucide-react";

const HERO_BG = "https://files.cdn-files-a.com/admin/system_photos_stock/2000_69700a3c036e9.jpg";

const stats = [
  { value: "15+", label: "Countries Served" },
  { value: "200+", label: "Verified Suppliers" },
  { value: "5,000+", label: "MT Exported Monthly" },
  { value: "99.8%", label: "On-Time Delivery" },
];

const trustPills = [
  { icon: Shield, label: "SGS Verified Partners" },
  { icon: Award, label: "ISO 9001 Compliant" },
  { icon: Globe, label: "FOB · CIF · Ex Works" },
];

export function Hero() {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={HERO_BG}
          alt="Indonesia cargo port shipping"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/90 via-[#1D3557]/80 to-[#1D3557]/50" />
      </div>

      {/* Red accent stripe */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#CC0001]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 w-full">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#CC0001]/20 border border-[#CC0001]/40 text-red-300 px-4 py-1.5 rounded-full text-sm mb-6">
            <span className="w-2 h-2 bg-[#CC0001] rounded-full animate-pulse" />
            Indonesia's Premier B2B Export Partner
          </div>

          <h1 className="text-white mb-6" style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)", fontWeight: 700, lineHeight: 1.2 }}>
            Connecting Indonesia<br />
            <span className="text-[#CC0001]">to Global Markets</span>
          </h1>

          <p className="text-gray-200 text-lg mb-8 max-w-xl leading-relaxed">
            ANSEN Global is your verified, risk-free sourcing partner for premium Indonesian commodities.
            From quality control to customs documentation — we manage every step, so you don't have to.
          </p>

          {/* Trust pills */}
          <div className="flex flex-wrap gap-3 mb-10">
            {trustPills.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 text-white text-sm px-3 py-1.5 rounded-full">
                <Icon className="w-4 h-4 text-[#CC0001]" />
                {label}
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => handleScrollTo("contact")}
              className="flex items-center gap-2 bg-[#CC0001] hover:bg-[#a80001] text-white px-8 py-3.5 rounded font-semibold text-base transition-all hover:shadow-lg hover:shadow-red-900/30"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleScrollTo("products")}
              className="flex items-center gap-2 border border-white/50 text-white hover:bg-white/10 px-8 py-3.5 rounded font-semibold text-base transition-all"
            >
              View Products
            </button>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl">
          {stats.map(({ value, label }) => (
            <div key={label} className="border-l-2 border-[#CC0001] pl-4">
              <div className="text-white text-2xl font-bold">{value}</div>
              <div className="text-gray-300 text-xs mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/50">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-white/30 animate-pulse" />
      </div>
    </section>
  );
}
