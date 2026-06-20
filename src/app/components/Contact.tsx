import { useState } from "react";
import {
  MapPin,
  Mail,
  Phone,
  Send,
  CheckCircle,
  Upload,
  ChevronRight,
} from "lucide-react";

const incoterms = [
  "FOB (Free On Board)",
  "CIF (Cost, Insurance & Freight)",
  "Ex Works",
  "CFR (Cost & Freight)",
  "DDP (Delivered Duty Paid)",
  "FCA (Free Carrier)",
];
const countries = [
  "United States",
  "United Kingdom",
  "Germany",
  "Netherlands",
  "France",
  "Italy",
  "Spain",
  "China",
  "Japan",
  "South Korea",
  "Singapore",
  "Australia",
  "Canada",
  "India",
  "UAE",
  "Saudi Arabia",
  "Brazil",
  "Mexico",
  "Other",
];
const productInterests = [
  "Cloves",
  "Black Pepper",
  "Nutmeg",
  "Cinnamon",
  "Coffee",
  "Cocoa",
  "Teak Furniture",
  "Rattan Products",
  "Bamboo Products",
  "Nickel Ore",
  "Bauxite",
  "Coal",
  "Refined Coconut Oil",
  "Palm Oil",
  "Textile / Garments",
  "Other (specify below)",
];

interface FormData {
  step: number;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  country: string;
  productInterest: string;
  quantity: string;
  quantityUnit: string;
  incoterm: string;
  targetPort: string;
  additionalSpecs: string;
  file: File | null;
}

export function Contact() {
  const [form, setForm] = useState<FormData>({
    step: 1,
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    country: "",
    productInterest: "",
    quantity: "",
    quantityUnit: "MT",
    incoterm: "",
    targetPort: "",
    additionalSpecs: "",
    file: null,
  });
  const [submitted, setSubmitted] = useState(false);

  const update = (
    field: keyof FormData,
    value: string | number | File | null,
  ) => setForm((f) => ({ ...f, [field]: value }));

  const canProceedStep1 =
    form.companyName &&
    form.contactName &&
    form.email &&
    form.country;
  const canProceedStep2 =
    form.productInterest && form.quantity && form.incoterm;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="contact" className="py-20 bg-[#1D3557]">
        <div className="max-w-xl mx-auto px-6 text-center">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-white" />
          </div>
          <h2
            className="text-white mb-3"
            style={{ fontWeight: 700, fontSize: "1.6rem" }}
          >
            Inquiry Received!
          </h2>
          <p className="text-white/70 mb-6 leading-relaxed">
            Thank you,{" "}
            <strong className="text-white">
              {form.contactName}
            </strong>
            . Your RFQ has been submitted successfully. Our
            international sales team will review your
            requirements and respond within{" "}
            <strong className="text-white">
              1 business day
            </strong>
            .
          </p>
          <div className="bg-white/10 border border-white/20 rounded-xl p-5 text-left mb-6">
            <div className="text-white/50 text-xs mb-3 uppercase tracking-widest">
              Your Inquiry Summary
            </div>
            <div className="space-y-2 text-sm">
              {[
                ["Company", form.companyName],
                ["Country", form.country],
                ["Product", form.productInterest],
                [
                  "Quantity",
                  `${form.quantity} ${form.quantityUnit}`,
                ],
                ["Incoterm", form.incoterm],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between">
                  <span className="text-white/50">{k}</span>
                  <span className="text-white font-medium">
                    {v}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={() => {
              setSubmitted(false);
              setForm({ ...form, step: 1 });
            }}
            className="border border-white/30 text-white hover:bg-white/10 px-6 py-2.5 rounded font-semibold transition-colors text-sm"
          >
            Submit Another Inquiry
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-20 bg-[#1D3557]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-[#CC0001] text-xs font-semibold uppercase tracking-widest mb-2">
            Start Your Sourcing Journey
          </p>
          <h2
            className="text-white mb-4"
            style={{
              fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
              fontWeight: 700,
              lineHeight: 1.25,
            }}
          >
            Request a Quote
          </h2>
          <p className="text-white/60 leading-relaxed">
            Fill out the structured RFQ form and our team will
            prepare a tailored commercial proposal within 1
            business day.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Left: contact info */}
          <div className="space-y-6">
            <div>
              <p className="text-white/50 text-xs uppercase tracking-widest mb-4">
                Get in Touch
              </p>
              <div className="space-y-4">
                {[
                  //{ icon: MapPin, label: "Surabaya HQ", value: "Surabaya 60111" },
                  {
                    icon: MapPin,
                    label: "Gresik Office",
                    value:
                      "Jl. Mayjen Sungkono, Gresik, Indonesia 61124",
                  },
                  {
                    icon: Mail,
                    label: "Email",
                    value: "sales@ansenglobal.com",
                  },
                  {
                    icon: Phone,
                    label: "WhatsApp",
                    value: "+62 813-3113-1286",
                  },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex gap-3">
                    <div className="w-8 h-8 bg-white/10 rounded flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-[#CC0001]" />
                    </div>
                    <div>
                      <div className="text-white/50 text-xs">
                        {label}
                      </div>
                      <div className="text-white text-sm leading-snug">
                        {value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map embed placeholder */}
            <div className="rounded-xl overflow-hidden h-44 bg-white/10 relative flex items-center justify-center">
              <iframe
                title="ANSEN Global Gresik Office"
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  position: "absolute",
                  inset: 0,
                }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63338.61724463624!2d112.61173718865025!3d-7.164834453106328!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd800504acb3253%3A0x25d71798cd652fb9!2sGresik%2C%20Gresik%20Regency%2C%20East%20Java%2C%20Indonesia!5e0!3m2!1sen!2ssg!4v1780308283561!5m2!1sen!2ssg"              
                />
            </div>

            {/* Lead magnet */}
            <div className="bg-[#CC0001]/20 border border-[#CC0001]/30 rounded-xl p-5">
              <p className="text-white font-semibold text-sm mb-1">
                📘 Free Resource
              </p>
              <p className="text-white/70 text-xs leading-relaxed mb-3">
                Download "The 2026 Guide to Importing from
                Indonesia" — Incoterms, regulations, commodity
                pricing & more.
              </p>
              <button className="text-[#CC0001] text-xs font-semibold border border-[#CC0001]/50 px-3 py-1.5 rounded hover:bg-[#CC0001] hover:text-white transition-colors">
                Download Free Guide →
              </button>
            </div>
          </div>

          {/* Right: multi-step RFQ form */}
          <div className="lg:col-span-2">
            {/* Step indicator */}
            <div className="flex items-center gap-2 mb-8">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className="flex items-center gap-2"
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                      form.step > s
                        ? "bg-green-500 text-white"
                        : form.step === s
                          ? "bg-[#CC0001] text-white"
                          : "bg-white/10 text-white/40"
                    }`}
                  >
                    {form.step > s ? (
                      <CheckCircle className="w-4 h-4" />
                    ) : (
                      s
                    )}
                  </div>
                  <span
                    className={`text-xs ${form.step >= s ? "text-white/80" : "text-white/30"}`}
                  >
                    {s === 1
                      ? "Company Info"
                      : s === 2
                        ? "Product Requirements"
                        : "Additional Details"}
                  </span>
                  {s < 3 && (
                    <ChevronRight className="w-4 h-4 text-white/20" />
                  )}
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur"
            >
              {/* Step 1: Company */}
              {form.step === 1 && (
                <div className="space-y-4">
                  <h3 className="text-white font-semibold mb-4">
                    Step 1: Your Company Information
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-white/60 text-xs block mb-1.5">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        value={form.companyName}
                        onChange={(e) =>
                          update("companyName", e.target.value)
                        }
                        placeholder="Acme Trading Co."
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-[#CC0001]"
                      />
                    </div>
                    <div>
                      <label className="text-white/60 text-xs block mb-1.5">
                        Contact Name *
                      </label>
                      <input
                        type="text"
                        value={form.contactName}
                        onChange={(e) =>
                          update("contactName", e.target.value)
                        }
                        placeholder="John Smith"
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-[#CC0001]"
                      />
                    </div>
                    <div>
                      <label className="text-white/60 text-xs block mb-1.5">
                        Business Email *
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          update("email", e.target.value)
                        }
                        placeholder="john@acme.com"
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-[#CC0001]"
                      />
                    </div>
                    <div>
                      <label className="text-white/60 text-xs block mb-1.5">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          update("phone", e.target.value)
                        }
                        placeholder="+1 555 000 0000"
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-[#CC0001]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-white/60 text-xs block mb-1.5">
                      Country *
                    </label>
                    <select
                      value={form.country}
                      onChange={(e) =>
                        update("country", e.target.value)
                      }
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#CC0001] [&>option]:text-gray-800"
                    >
                      <option value="">
                        Select your country…
                      </option>
                      {countries.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      disabled={!canProceedStep1}
                      onClick={() => update("step", 2)}
                      className="bg-[#CC0001] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#a80001] text-white px-6 py-2.5 rounded-lg font-semibold text-sm transition-colors flex items-center gap-2"
                    >
                      Next: Product Requirements{" "}
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Product */}
              {form.step === 2 && (
                <div className="space-y-4">
                  <h3 className="text-white font-semibold mb-4">
                    Step 2: Product Requirements
                  </h3>
                  <div>
                    <label className="text-white/60 text-xs block mb-1.5">
                      Product of Interest *
                    </label>
                    <select
                      value={form.productInterest}
                      onChange={(e) =>
                        update(
                          "productInterest",
                          e.target.value,
                        )
                      }
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#CC0001] [&>option]:text-gray-800"
                    >
                      <option value="">Select product…</option>
                      {productInterests.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-white/60 text-xs block mb-1.5">
                        Target Quantity (MOQ) *
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="number"
                          value={form.quantity}
                          onChange={(e) =>
                            update("quantity", e.target.value)
                          }
                          placeholder="e.g. 20"
                          className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-[#CC0001]"
                        />
                        <select
                          value={form.quantityUnit}
                          onChange={(e) =>
                            update(
                              "quantityUnit",
                              e.target.value,
                            )
                          }
                          className="bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#CC0001] [&>option]:text-gray-800"
                        >
                          {[
                            "MT",
                            "KG",
                            "CBM",
                            "TEU",
                            "FCL",
                            "pcs",
                          ].map((u) => (
                            <option key={u}>{u}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="text-white/60 text-xs block mb-1.5">
                        Preferred Incoterm *
                      </label>
                      <select
                        value={form.incoterm}
                        onChange={(e) =>
                          update("incoterm", e.target.value)
                        }
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#CC0001] [&>option]:text-gray-800"
                      >
                        <option value="">
                          Select incoterm…
                        </option>
                        {incoterms.map((i) => (
                          <option key={i} value={i}>
                            {i}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-white/60 text-xs block mb-1.5">
                      Destination Port
                    </label>
                    <input
                      type="text"
                      value={form.targetPort}
                      onChange={(e) =>
                        update("targetPort", e.target.value)
                      }
                      placeholder="e.g. Port of Rotterdam, Netherlands"
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-[#CC0001]"
                    />
                  </div>
                  <div className="flex justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => update("step", 1)}
                      className="border border-white/20 text-white/70 hover:text-white px-6 py-2.5 rounded-lg font-semibold text-sm transition-colors"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      disabled={!canProceedStep2}
                      onClick={() => update("step", 3)}
                      className="bg-[#CC0001] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#a80001] text-white px-6 py-2.5 rounded-lg font-semibold text-sm transition-colors flex items-center gap-2"
                    >
                      Next: Additional Details{" "}
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Additional */}
              {form.step === 3 && (
                <div className="space-y-4">
                  <h3 className="text-white font-semibold mb-4">
                    Step 3: Additional Specifications
                  </h3>
                  <div>
                    <label className="text-white/60 text-xs block mb-1.5">
                      Product Specifications & Notes
                    </label>
                    <textarea
                      value={form.additionalSpecs}
                      onChange={(e) =>
                        update(
                          "additionalSpecs",
                          e.target.value,
                        )
                      }
                      placeholder="Include any specific grades, certifications required, packaging preferences, delivery schedule, or any other requirements…"
                      rows={5}
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-[#CC0001] resize-none"
                    />
                  </div>

                  {/* File upload */}
                  <div>
                    <label className="text-white/60 text-xs block mb-1.5">
                      Attach Spec Sheet (optional)
                    </label>
                    <label className="flex flex-col items-center justify-center h-20 border-2 border-dashed border-white/20 rounded-lg cursor-pointer hover:border-[#CC0001]/50 transition-colors">
                      <Upload className="w-5 h-5 text-white/40 mb-1" />
                      <span className="text-white/40 text-xs">
                        {form.file
                          ? form.file.name
                          : "Click to upload PDF, Excel, or Word"}
                      </span>
                      <input
                        type="file"
                        accept=".pdf,.xlsx,.xls,.doc,.docx"
                        className="hidden"
                        onChange={(e) =>
                          update(
                            "file",
                            e.target.files?.[0] ?? null,
                          )
                        }
                      />
                    </label>
                  </div>

                  <p className="text-white/30 text-xs">
                    By submitting, you agree to our Privacy
                    Policy. Your data is used solely for
                    processing your inquiry and will not be
                    shared with third parties.
                  </p>

                  <div className="flex justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => update("step", 2)}
                      className="border border-white/20 text-white/70 hover:text-white px-6 py-2.5 rounded-lg font-semibold text-sm transition-colors"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="bg-[#CC0001] hover:bg-[#a80001] text-white px-8 py-2.5 rounded-lg font-semibold text-sm transition-colors flex items-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      Submit RFQ
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}