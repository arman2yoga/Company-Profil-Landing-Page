import {
  MapPin,
  Building2,
  Users,
  Target,
  Eye,
} from "lucide-react";

const PORT_IMG =
  "https://images.unsplash.com/photo-1662083823095-c509c12e3d7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxJbmRvbmVzaWElMjBwb3J0JTIwY2FyZ28lMjBzaGlwcGluZyUyMGV4cG9ydHxlbnwxfHx8fDE3ODAyMjY4ODB8MA&ixlib=rb-4.1.0&q=80&w=1080";

const legalDetails = [
  { label: "Company Type", value: "Commanditaire Vennootschap (CV)" },
  { label: "NIB (Business ID)", value: "0306260105753" },
  { label: "ETPIK License", value: "Export-Licensed (Active)" },
  { label: "Tax ID (NPWP)", value: "10.000.000.0-098.600.081" },
  { label: "Established", value: "2020 — Gresik, Indonesia" },
  {
    label: "Bank Policy",
    value:
      "Official Corp. Accounts Only — No Personal Transfers",
  },
];

const offices = [
  /*{
    city: "Jakarta (HQ)",
    address: "Jl. Sudirman No. 12, SCBD, Jakarta Selatan 12190",
    role: "Head Office & Sales",
  },*/
  {
    city: "Gresik",
    address: "Jl. Mayjen Sungkono, Gresik, Indonesia 61124",
    role: "Operations & Handicrafts",
  },
];

const teamMembers = [
  {
    name: "Arman Yoga",
    title: "Founder & CEO",
    background:
      "commodity trading & export logistics.",
  },
  {
    name: "Suparman",
    title: "Head of Quality Control",
    background:
      "Ex-SGS Indonesia; HACCP & ISO 9001 Lead Auditor.",
  },
  {
    name: "Budi Prasetyo",
    title: "Export Operations Director",
    background:
      "Customs, freight forwarding & trade compliance specialist.",
  },
  {
    name: "Gadis Mega",
    title: "International Sales Manager",
    background:
      "Multilingual (EN/CN/ES); B2B procurement expert.",
  },
];

export function AboutUs() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-[#CC0001] text-xs font-semibold uppercase tracking-widest mb-2">
            Who We Are
          </p>
          <h2
            className="text-[#1D3557] mb-4"
            style={{
              fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
              fontWeight: 700,
              lineHeight: 1.25,
            }}
          >
            About ANSEN Global
          </h2>
          <p className="text-gray-500 leading-relaxed">
            We are Indonesia's trusted B2B export and sourcing
            company, purpose-built to eliminate the friction and
            risk that international buyers face when sourcing
            from Southeast Asia.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Left: image + story */}
          <div>
            <div className="relative rounded-xl overflow-hidden h-72 mb-6">
              <img
                src={PORT_IMG}
                alt="Indonesia waterway and trade"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1D3557]/70 to-transparent" />
              <div className="absolute bottom-5 left-5">
                <div className="text-white/70 text-xs mb-1">
                  Established 2020
                </div>
                <div className="text-white font-bold text-lg">
                  ANSEN Global — Gresik, Indonesia
                </div>
                <div className="text-white/70 text-xs mb-1">
                  CV. AMANAH SUKSES SENTOSA
                </div>
              </div>
            </div>

            {/* Founder message */}
            <div className="bg-[#F8FAFC] border-l-4 border-[#CC0001] rounded-r-lg p-5">
              <p className="text-gray-600 text-sm leading-relaxed italic mb-3">
                "International buyers deserve a partner they can
                trust completely. ANSEN Global was founded on
                one principle: remove every uncertainty from
                Indonesian sourcing. We verify before we ship,
                we document before we seal, and we communicate
                at every step."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#1D3557] rounded-full flex items-center justify-center text-white font-bold text-sm">
                  AS
                </div>
                <div>
                  <div className="text-gray-800 font-semibold text-sm">
                    Arman Yoga
                  </div>
                  <div className="text-gray-400 text-xs">
                    Founder & CEO, ANSEN Global (CV AMANAH SUKSES SENTOSA)
                  </div>
                </div>
              </div>
            </div>

            {/* Offices */}
            <div className="mt-5">
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-4 h-4 text-[#CC0001]" />
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Our Offices</p>
              </div>
              <div className="space-y-3">
                {offices.map(({ city, address, role }) => (
                  <div key={city} className="flex gap-3 p-4 border border-gray-100 rounded-lg">
                    <div className="w-2 h-2 bg-[#CC0001] rounded-full mt-1.5 shrink-0" />
                    <div>
                      <div className="text-[#1D3557] font-semibold text-sm">{city}</div>
                      <div className="text-gray-400 text-xs">{address}</div>
                      <div className="text-gray-500 text-xs mt-0.5 italic">{role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: mission/vision + legal */}
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-[#1D3557] text-white rounded-xl p-5">
                <Target className="w-6 h-6 text-[#CC0001] mb-3" />
                <h3
                  className="font-bold mb-2"
                  style={{ fontSize: "0.95rem" }}
                >
                  Our Mission
                </h3>
                <p className="text-white/75 text-sm leading-relaxed">
                  To be a trusted bridge between the richness of
                  Indonesian products and the needs of the
                  international market, prioritizing quality,
                  integrity, and innovation at every step. — We
                  provide professional export solutions that
                  adhere to global standards, providing quality
                  assurance and peace of mind to customers
                  worldwide.
                </p>
              </div>
              <div className="bg-[#F8FAFC] border border-gray-100 rounded-xl p-5">
                <Eye className="w-6 h-6 text-[#CC0001] mb-3" />
                <h3
                  className="text-[#1D3557] font-bold mb-2"
                  style={{ fontSize: "0.95rem" }}
                >
                  Our Vision
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  1. Providing Indonesian products and
                  commodities that meet international quality
                  standards.
                  <br />
                  2. Building a transparent, professional, and
                  sustainable global trade network.
                  <br />
                  3. Empowering local producers, MSMEs, and
                  Indonesian industry players to compete in the
                  international market.
                  <br />
                  4. Maintaining consistent quality through a
                  strict quality control system.
                  <br />
                  5. Prioritizing customer satisfaction and
                  long-term, mutually beneficial partnerships.
                </p>
              </div>
            </div>

            {/* Legal & compliance */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Building2 className="w-4 h-4 text-[#CC0001]" />
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                  Legal & Compliance
                </p>
              </div>
              <div className="border border-gray-100 rounded-xl overflow-hidden">
                {legalDetails.map(({ label, value }, i) => (
                  <div
                    key={label}
                    className={`flex justify-between px-4 py-2.5 text-sm ${i % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}`}
                  >
                    <span className="text-gray-400">
                      {label}
                    </span>
                    <span className="text-gray-700 font-medium text-right max-w-[55%]">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Team */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <Users className="w-5 h-5 text-[#CC0001]" />
            <h3
              className="text-[#1D3557]"
              style={{ fontWeight: 700, fontSize: "1.1rem" }}
            >
              Our Team
            </h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {teamMembers.map(({ name, title, background }) => {
              const initials = name
                .split(" ")
                .map((n) => n[0])
                .join("");
              return (
                <div
                  key={name}
                  className="bg-[#F8FAFC] border border-gray-100 rounded-xl p-5 text-center hover:shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <div className="w-14 h-14 bg-[#1D3557] rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-3">
                    {initials}
                  </div>
                  <div className="text-[#1D3557] font-semibold text-sm">
                    {name}
                  </div>
                  <div className="text-[#CC0001] text-xs mb-2">
                    {title}
                  </div>
                  <p className="text-gray-500 text-xs leading-relaxed">
                    {background}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}