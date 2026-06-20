import { CheckCircle } from "lucide-react";

const certifications = [
  { name: "SGS", desc: "Inspection Partner" },
  { name: "ISO 9001", desc: "Quality Management" },
  { name: "HACCP", desc: "Food Safety" },
  { name: "Sucofindo", desc: "Survey Partner" },
  { name: "Intertek", desc: "Testing & Certification" },
  { name: "BPOM", desc: "Indonesian FDA" },
];

const trustPoints = [
  "Company Registered — NIB Verified",
  "Official Corporate Bank Accounts Only",
  "Physical Office: Gresik",
  "Export License: ETPIK Certified",
];

export function TrustBanner() {
  return (
    <section className="bg-[#F8FAFC] border-y border-gray-200 py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Left: legitimacy signals */}
          <div className="flex-1">
            <p className="text-xs font-semibold text-[#CC0001] uppercase tracking-widest mb-3">
              Verified & Compliant
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {trustPoints.map((pt) => (
                <div key={pt} className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle className="w-4 h-4 text-[#CC0001] shrink-0" />
                  {pt}
                </div>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="hidden md:block w-px h-16 bg-gray-300" />

          {/* Right: certification logos */}
          <div className="flex-1">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3 text-center md:text-left">
              Certifications & Inspection Partners
            </p>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              {certifications.map(({ name, desc }) => (
                <div
                  key={name}
                  className="flex flex-col items-center justify-center border border-gray-200 bg-white rounded px-4 py-2 min-w-[80px]"
                >
                  <span className="text-[#1D3557] font-bold text-sm leading-tight">{name}</span>
                  <span className="text-gray-400 text-xs mt-0.5">{desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
