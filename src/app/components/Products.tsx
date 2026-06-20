import { useState } from "react";
import { Search, ArrowRight, Package } from "lucide-react";
import coffeeImg from "../../imports/green-bean-robusta.jpg";
import supariImg from "../../imports/Pinang.jpg";
import wood_dowelImg from "../../imports/Dowel_Wood_Rods.png";

const SPICE_IMG =
  "https://images.unsplash.com/photo-1558005530-a7958896ec60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRvbmVzaWElMjBzcGljZXMlMjBhZ3JpY3VsdHVyZSUyMHRyb3BpY2FsfGVufDF8fHx8MTc4MDIyNjg4MXww&ixlib=rb-4.1.0&q=80&w=1080";
const FURNITURE_IMG =
  "https://images.unsplash.com/photo-1586319826907-1ff4aadbaddc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRvbmVzaWElMjBmdXJuaXR1cmUlMjBoYW5kaWNyYWZ0JTIwd29vZCUyMGNyYWZ0c3xlbnwxfHx8fDE3ODAyMjY4ODF8MA&ixlib=rb-4.1.0&q=80&w=1080";
const MINING_IMG =
  "https://images.unsplash.com/photo-1523848309072-c199db53f137?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbmclMjBtaW5lcmFscyUyMHJhdyUyMG1hdGVyaWFscyUyMGV4Y2F2YXRpb258ZW58MXx8fHwxNzgwMjI2ODg4fDA&ixlib=rb-4.1.0&q=80&w=1080";

interface ProductSpec {
  key: string;
  value: string;
}

interface Product {
  id: string;
  category: string;
  name: string;
  image: string;
  hsCode: string;
  origin: string;
  specs: ProductSpec[];
  containerCapacity: { ft20: string; ft40: string };
  incoterms: string[];
  certifications: string[];
}

const products: Product[] = [
  {
    id: "1",
    category: "Agriculture & Spices",
    name: "Coffee Robusta (Green Bean)",
    image: coffeeImg,
    hsCode: "0901.11.10",
    origin: "Java, Indonesia",
    specs: [
      { key: "Moisture", value: "≤ 12.5%" },
      { key: "Defect Count", value: "Max 11" },
      { key: "Processing", value: "Natural" },
      { key: "Foreign Matter", value: "Max 0.5%" },
      {
        key: "Packing",
        value: "60 kg Jute Bag + GrainPro Liner",
      },
      { key: "Grade", value: "1 | 2" },
      //{ key: "MOQ", value: "1 × 20ft Container" },
    ],
    containerCapacity: { ft20: "~19 MT", ft40: "~28 MT" },
    incoterms: [
      "FOB Surabaya",
      "CIF Rotterdam",
      "CIF Shanghai",
    ],
    certifications: [
      "Phytosanitary",
      "COO",
      "SGS",
      "Rainforest Alliance",
    ],
  },
  {
    id: "2",
    category: "Agriculture & Spices",
    name: "Areca Nut / Betel Nut / Supari",
    image: supariImg,
    hsCode: "0802.80.00",
    origin: "Indonesia",
    specs: [
      { key: "Moisture Content", value: "Max 5%" },
      { key: "Purity", value: "Min. 95%" },
      { key: "Foreign Matter", value: "Max 1%" },
      { key: "Packing", value: "50 Kg Gunny Bag / Jute Bag" },
      { key: "Grade", value: "95+ | 90/95 | 80/85" },
      { key: "Drying", value: "Sun / Oven" },
      //{ key: "MOQ", value: "1 x 20FT Container" },
    ],
    containerCapacity: { ft20: "~19 MT", ft40: "~26 MT" },
    incoterms: ["FOB", "CFR", "CIF Any Port"],
    certifications: [
      "Phytosanitary",
      "COO / SKA",
      "HACCP",
      "Organic Available",
    ],
  },
  {
    id: "3",
    category: "Furniture & Handicrafts",
    name: "Wooden Dowel Rods",
    image: wood_dowelImg,
    hsCode: "4421.99 / 4409",
    origin: "Java, Indoneisa",
    specs: [
      { key: "Material", value: "Hardwood" },
      { key: "Moisture Content", value: "8% ± 2%" },
      { key: "Dimensi ⌀", value: "5–50 mm (Custom MTO / OEM)" },
      { key: "Surface Finish", value: "Smooth Sanded" },
      { key: "Shape", value: "Round Cylindrical" },
      { key: "Color", value: "Natural Wood" },
      {
        key: "Defect",
        value: "No Crack, No Warp, No Blue Stain, No Mold",
      },
      { key: "Packing", value: "Knock-down, bubble wrapped" },
      //{ key: "MOQ", value: "1 × 20ft Container" },
      //{ key: "Lead Time", value: "30–45 days" },
    ],
    containerCapacity: { ft20: "~14 CBM", ft40: "~30 CBM" },
    incoterms: ["FOB Surabaya", "CIF Any Port", "DAP"],
    certifications: ["FSC Certified", "SVLK", "Fumigation"],
  },
  /*{
    id: "4",
    category: "Furniture & Handicrafts",
    name: "Rattan Basket Weaving",
    image: FURNITURE_IMG,
    hsCode: "4601.29.00",
    origin: "Cirebon, Java",
    specs: [
      { key: "Material", value: "Natural Rattan" },
      { key: "Packing", value: "Nested sets, carton" },
      { key: "Finish", value: "Natural / Whitewash / Painted" },
      { key: "Sizes", value: "S/M/L/XL" },
      { key: "MOQ", value: "500 pcs / style" },
      { key: "Lead Time", value: "21–30 days" },
    ],
    containerCapacity: { ft20: "~3,000 pcs", ft40: "~6,500 pcs" },
    incoterms: ["FOB Jakarta", "CIF Any Port", "Ex Works"],
    certifications: ["CITES (if applicable)", "Fumigation"],
  },
  {
    id: "5",
    category: "Minerals & Raw Materials",
    name: "Nickel Ore",
    image: MINING_IMG,
    hsCode: "2604.00.00",
    origin: "Sulawesi, Indonesia",
    specs: [
      { key: "Ni Content", value: "Min. 1.7%" },
      { key: "Fe Content", value: "15–25%" },
      { key: "Moisture", value: "≤ 35%" },
      { key: "Size", value: "-100mm" },
      { key: "Grade", value: "Saprolit / Limonite" },
      { key: "MOQ", value: "10,000 MT" },
    ],
    containerCapacity: { ft20: "~30 MT Bulk Vessel", ft40: "See bulk" },
    incoterms: ["FOB Morowali", "CIF China"],
    certifications: ["SGS Survey", "RKAB Licensed", "Export Quota"],
  },
  {
    id: "6",
    category: "Minerals & Raw Materials",
    name: "Refined Coconut Oil (RBD)",
    image: SPICE_IMG,
    hsCode: "1513.19.00",
    origin: "North Sulawesi",
    specs: [
      { key: "FFA", value: "≤ 0.1%" },
      { key: "Moisture", value: "≤ 0.1%" },
      { key: "Color", value: "Water white" },
      { key: "Packing", value: "Flexitank / ISO Tank / Drums" },
      { key: "MOQ", value: "1 Flexitank (20 MT)" },
      { key: "Grade", value: "RBD / Virgin" },
    ],
    containerCapacity: { ft20: "~20 MT (Flexitank)", ft40: "~24 MT" },
    incoterms: ["FOB Bitung", "CIF Rotterdam", "CIF India"],
    certifications: ["FSSC 22000", "Halal", "Kosher", "Organic available"],
  },*/
];

const categories = [
  "All",
  "Agriculture & Spices",
  "Furniture & Handicrafts",
  "Biomass & Renewable Materials",
  /*"Minerals & Raw Materials"*/
  ,
];

export function Products() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null);

  const filtered = products.filter((p) => {
    const matchCat =
      activeCategory === "All" || p.category === activeCategory;
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.hsCode.includes(search) ||
      p.category.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-10">
          <p className="text-[#CC0001] text-xs font-semibold uppercase tracking-widest mb-2">
            Product Catalog
          </p>
          <h2
            className="text-[#1D3557] mb-4"
            style={{
              fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
              fontWeight: 700,
              lineHeight: 1.25,
            }}
          >
            Products & Commodities
          </h2>
          <p className="text-gray-500 leading-relaxed">
            Browse our curated catalog of verified Indonesian
            exports. Each product includes full technical
            specifications, loading capacities, and available
            Incoterms.
          </p>
        </div>

        {/* Search & filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or HS code…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#CC0001] focus:ring-1 focus:ring-[#CC0001]"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? "bg-[#CC0001] text-white"
                    : "border border-gray-200 text-gray-600 hover:border-[#CC0001] hover:text-[#CC0001]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer group"
              onClick={() => setSelectedProduct(product)}
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-[#CC0001] text-white text-xs px-2.5 py-1 rounded-full">
                    {product.category}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="bg-white/90 text-gray-700 text-xs px-2 py-1 rounded font-mono">
                    HS {product.hsCode}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3
                  className="text-[#CC0001] mb-1"
                  style={{ fontWeight: 700, fontSize: "1rem" }}
                >
                  {product.name}
                </h3>
                <p className="text-gray-400 text-xs mb-4">
                  Origin: {product.origin}
                </p>
                <div className="space-y-1.5 mb-4">
                  {product.specs
                    .slice(0, 3)
                    .map(({ key, value }) => (
                      <div
                        key={key}
                        className="flex justify-between text-sm"
                      >
                        <span className="text-gray-400">
                          {key}
                        </span>
                        <span className="text-gray-700 font-medium">
                          {value}
                        </span>
                      </div>
                    ))}
                </div>
                <div className="flex items-center justify-between border-t border-gray-100 pt-3 mt-3">
                  <span className="text-xs text-gray-400">
                    20ft:{" "}
                    <span className="text-gray-600 font-medium">
                      {product.containerCapacity.ft20}
                    </span>
                  </span>
                  <button className="text-[#CC0001] text-sm font-semibold flex items-center gap-1 hover:underline">
                    Full Specs{" "}
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            onClick={() => handleScrollTo("contact")}
            className="inline-flex items-center gap-2 border-2 border-[#CC0001] text-[#CC0001] hover:bg-[#CC0001] hover:text-white px-8 py-3 rounded font-semibold transition-colors"
          >
            <Package className="w-4 h-4" />
            Request Quotation for Any Product
          </button>
        </div>
      </div>

      {/* Product detail modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 overflow-hidden rounded-t-xl">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-700 hover:bg-gray-100"
              >
                ×
              </button>
              <div className="absolute bottom-4 left-4">
                <div className="text-white/70 text-xs mb-0.5">
                  {selectedProduct.category}
                </div>
                <h3 className="text-white font-bold text-xl">
                  {selectedProduct.name}
                </h3>
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-gray-500 text-sm">
                    Origin:{" "}
                    <span className="text-gray-800">
                      {selectedProduct.origin}
                    </span>
                  </p>
                  <p className="text-gray-500 text-sm">
                    HS Code:{" "}
                    <span className="font-mono text-gray-800">
                      {selectedProduct.hsCode}
                    </span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400 mb-1">
                    Container Capacity
                  </p>
                  <p className="text-sm">
                    <span className="font-semibold">20ft:</span>{" "}
                    {selectedProduct.containerCapacity.ft20}
                  </p>
                  <p className="text-sm">
                    <span className="font-semibold">40ft:</span>{" "}
                    {selectedProduct.containerCapacity.ft40}
                  </p>
                </div>
              </div>

              <div className="mb-5">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
                  Technical Specifications
                </p>
                <div className="border border-gray-100 rounded-lg overflow-hidden">
                  {selectedProduct.specs.map(
                    ({ key, value }, i) => (
                      <div
                        key={key}
                        className={`flex justify-between px-4 py-2.5 text-sm ${i % 2 === 0 ? "bg-gray-50" : "bg-white"}`}
                      >
                        <span className="text-gray-500">
                          {key}
                        </span>
                        <span className="text-gray-800 font-medium">
                          {value}
                        </span>
                      </div>
                    ),
                  )}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-5">
                <div className="flex-1">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
                    Available Incoterms
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProduct.incoterms.map((t) => (
                      <span
                        key={t}
                        className="text-xs bg-[#1D3557]/10 text-[#1D3557] px-2.5 py-1 rounded-full"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
                    Certifications
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProduct.certifications.map((c) => (
                      <span
                        key={c}
                        className="text-xs bg-green-50 text-green-700 border border-green-200 px-2.5 py-1 rounded-full"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="gap-4 mb-1">
                <button className="inline-flex w-full gap-2 border-2 border-[#CC0001] text-[#CC0001] hover:bg-[#CC0001] hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">
                  Download The {selectedProduct.name} Catalog{" "}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div>
                <button
                  onClick={() => {
                    setSelectedProduct(null);
                    handleScrollTo("contact");
                  }}
                  className="w-full bg-[#CC0001] hover:bg-[#a80001] text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  Request Quote for {selectedProduct.name}{" "}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}