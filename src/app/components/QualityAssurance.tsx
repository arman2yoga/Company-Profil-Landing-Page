import { ShieldCheck, Microscope, ClipboardList, Camera, Truck, Star } from "lucide-react";

const QC_IMG = "https://images.unsplash.com/photo-1684695749267-233af13276d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdWFsaXR5JTIwY29udHJvbCUyMGluc3BlY3Rpb24lMjBpbmR1c3RyaWFsJTIwd2FyZWhvdXNlfGVufDF8fHx8MTc4MDIyNjg4N3ww&ixlib=rb-4.1.0&q=80&w=1080";

const qcSteps = [
  {
    icon: ClipboardList,
    phase: "Phase 1",
    title: "Pre-Production Audit",
    desc: "Factory capability assessment before production begins. We verify machinery, workforce capacity, and raw material sourcing to ensure the supplier can meet your specs.",
  },
  {
    icon: Microscope,
    phase: "Phase 2",
    title: "In-Line Inspection",
    desc: "Our QC inspectors visit the production floor during manufacturing. Critical checkpoints for dimensional accuracy, material quality, and workmanship standards.",
  },
  {
    icon: Camera,
    phase: "Phase 3",
    title: "Final Random Inspection (FRI)",
    desc: "AQL 2.5 sampling of finished goods before packing. Photographic evidence of each inspection provided to client within 24 hours.",
  },
  {
    icon: ShieldCheck,
    phase: "Phase 4",
    title: "Third-Party Verification",
    desc: "For regulated commodities, we coordinate SGS, Sucofindo, or Intertek inspection. Lab testing for moisture, purity, and chemical compliance as required.",
  },
  {
    icon: Truck,
    phase: "Phase 5",
    title: "Container Loading Supervision",
    desc: "ANSEN QC team physically supervises container stuffing. Cargo tally, photographic documentation, and a Container Loading Report (CLR) issued before seal.",
  },
];

const partners = [
  { name: "SGS", role: "Global Inspection & Testing" },
  { name: "Sucofindo", role: "Government Survey Body (Indonesia)" },
  { name: "Intertek", role: "Quality & Safety Testing" },
  { name: "BV (Bureau Veritas)", role: "International Classification" },
];

const testimonials = [
  {
    quote: "We had been burned twice by Indonesian suppliers who sent off-spec goods. ANSEN's pre-shipment inspection caught a 12% moisture variance in our black pepper cargo before it was loaded. Saved us from a nightmare.",
    company: "European Spice Importer",
    country: "Netherlands",
  },
  {
    quote: "The documentation ANSEN provides is flawless. Every shipment arrives with a complete documentation package — no delays at our port, no customs queries. That consistency is worth everything to us.",
    company: "Asian Commodity Trader",
    country: "Singapore",
  },
  {
    quote: "As a furniture retailer, product consistency is critical. ANSEN's factory audits and loading supervision have given us the confidence to place large POs. 8 containers in 14 months — zero rejections.",
    company: "Home Furnishing Chain",
    country: "United States",
  },
];

export function QualityAssurance() {
  return (
    <section id="quality" className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-[#CC0001] text-xs font-semibold uppercase tracking-widest mb-2">
            Zero Compromise
          </p>
          <h2 className="text-[#1D3557] mb-4" style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, lineHeight: 1.25 }}>
            Quality Assurance
          </h2>
          <p className="text-gray-500 leading-relaxed">
            Every container we ship is backed by a documented, multi-stage quality control process. We don't seal a container until we're 100% confident it meets your specifications.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Left: QC steps */}
          <div className="space-y-4">
            {qcSteps.map(({ icon: Icon, phase, title, desc }, i) => (
              <div key={title} className="flex gap-4 bg-white rounded-xl p-5 border border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 bg-[#CC0001]/10 rounded-lg flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#CC0001]" />
                  </div>
                  {i < qcSteps.length - 1 && (
                    <div className="w-px flex-1 bg-gray-200 mt-2" />
                  )}
                </div>
                <div>
                  <span className="text-[#CC0001] text-xs font-semibold">{phase}</span>
                  <h3 className="text-[#1D3557] mb-1.5" style={{ fontWeight: 700, fontSize: "0.95rem" }}>
                    {title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: image + partners */}
          <div className="space-y-6">
            <div className="relative rounded-xl overflow-hidden h-64">
              <img src={QC_IMG} alt="Quality control warehouse inspection" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1D3557]/60 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="text-white font-bold text-sm">Pre-shipment inspection — every container, every time.</div>
              </div>
            </div>

            {/* Standards */}
            <div className="bg-[#1D3557] rounded-xl p-6 text-white">
              <p className="text-white/60 text-xs uppercase tracking-widest mb-4">Quality Standards We Work To</p>
              <div className="grid grid-cols-2 gap-3">
                {["ISO 9001:2015", "HACCP", "AQL 2.5 Sampling", "FSSC 22000", "FDA (US market)", "EU Food Safety"].map((std) => (
                  <div key={std} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-[#CC0001] rounded-full shrink-0" />
                    <span className="text-white/80 text-sm">{std}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Inspection partners */}
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
                Third-Party Inspection Partners
              </p>
              <div className="grid grid-cols-2 gap-3">
                {partners.map(({ name, role }) => (
                  <div key={name} className="bg-white border border-gray-100 rounded-lg p-3">
                    <div className="text-[#1D3557] font-bold text-sm">{name}</div>
                    <div className="text-gray-400 text-xs mt-0.5">{role}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <Star className="w-5 h-5 text-[#CC0001]" />
            <h3 className="text-[#1D3557]" style={{ fontWeight: 700, fontSize: "1.1rem" }}>
              Client Case Studies
            </h3>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map(({ quote, company, country }) => (
              <div key={company} className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-md hover:-translate-y-0.5 transition-all">
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#CC0001] text-[#CC0001]" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 italic">"{quote}"</p>
                <div className="border-t border-gray-100 pt-4">
                  <div className="text-gray-800 font-semibold text-sm">{company}</div>
                  <div className="text-gray-400 text-xs">{country}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
