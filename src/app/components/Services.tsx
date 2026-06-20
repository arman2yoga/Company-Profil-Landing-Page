import { Search, ClipboardCheck, FileText, Ship, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Search,
    title: "Sourcing & Procurement",
    desc: "We identify and vet qualified Indonesian suppliers matching your exact product specifications, MOQ, and budget parameters — eliminating the risk of unreliable vendors.",
    steps: ["Requirement Analysis", "Supplier Shortlisting", "Factory Audit", "Price Negotiation"],
  },
  {
    icon: ClipboardCheck,
    title: "Quality Control & Inspection",
    desc: "Our in-house QC team and third-party inspection partners (SGS, Sucofindo) perform rigorous pre-shipment inspections at every production stage.",
    steps: ["Pre-production Check", "In-line Inspection", "Final Random Inspection", "Lab Testing"],
  },
  {
    icon: FileText,
    title: "Export Documentation & Customs",
    desc: "We handle all mandatory export documentation — from Certificate of Origin and phytosanitary certificates to Packing Lists and Bill of Lading — ensuring zero customs delays.",
    steps: ["Commercial Invoice", "Certificate of Origin", "Phytosanitary Cert", "B/L & Packing List"],
  },
  {
    icon: Ship,
    title: "Logistics & Shipping",
    desc: "Full-service freight forwarding on your preferred Incoterms (FOB, CIF, Ex Works). We coordinate trucking, container loading, and tracking from our warehouse to your port.",
    steps: ["Freight Booking", "Container Loading", "Customs Clearance", "Real-time Tracking"],
  },
];

const processSteps = [
  { num: "01", label: "Inquiry & RFQ", sub: "Submit your requirements" },
  { num: "02", label: "Supplier Sourcing", sub: "Vetted factory matching" },
  { num: "03", label: "Quality Control", sub: "Pre-shipment inspection" },
  { num: "04", label: "Documentation", sub: "Complete export paperwork" },
  { num: "05", label: "Shipment", sub: "Door-to-port delivery" },
  { num: "06", label: "After-Sales", sub: "Claims & follow-up support" },
];

export function Services() {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-[#CC0001] text-xs font-semibold uppercase tracking-widest mb-2">
            End-to-End Solutions
          </p>
          <h2 className="text-[#1D3557] mb-4" style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, lineHeight: 1.25 }}>
            Our Core Services
          </h2>
          <p className="text-gray-500 leading-relaxed">
            ANSEN Global eliminates every pain point in international sourcing. We act as your dedicated in-country team, managing end-to-end operations so you receive verified, compliant goods — on time.
          </p>
        </div>

        {/* Process flow */}
        <div className="bg-[#1D3557] rounded-xl p-8 mb-14 overflow-x-auto">
          <p className="text-white/60 text-xs uppercase tracking-widest mb-6">The ANSEN Process</p>
          <div className="flex items-start gap-0 min-w-max">
            {processSteps.map((step, i) => (
              <div key={step.num} className="flex items-center">
                <div className="flex flex-col items-center text-center w-28">
                  <div className="w-10 h-10 rounded-full bg-[#CC0001] flex items-center justify-center text-white text-xs font-bold mb-2">
                    {step.num}
                  </div>
                  <div className="text-white text-xs font-semibold leading-tight">{step.label}</div>
                  <div className="text-white/50 text-xs mt-0.5">{step.sub}</div>
                </div>
                {i < processSteps.length - 1 && (
                  <div className="w-8 h-px bg-white/30 mx-1 mt-[-18px]" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Service cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map(({ icon: Icon, title, desc, steps }) => (
            <div
              key={title}
              className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group"
            >
              <div className="w-11 h-11 bg-[#CC0001]/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#CC0001] transition-colors">
                <Icon className="w-5 h-5 text-[#CC0001] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-[#1D3557] mb-2" style={{ fontWeight: 700, fontSize: "1.05rem" }}>
                {title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">{desc}</p>
              <div className="flex flex-wrap gap-2">
                {steps.map((s) => (
                  <span key={s} className="text-xs border border-gray-200 text-gray-600 px-2.5 py-1 rounded-full">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            onClick={() => handleScrollTo("contact")}
            className="inline-flex items-center gap-2 bg-[#CC0001] hover:bg-[#a80001] text-white px-8 py-3 rounded font-semibold transition-colors"
          >
            Start Your Inquiry <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
