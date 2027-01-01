export type FinishType = "Laminated" | "Unlaminated" | "Multicolor";

export interface BagProduct {
  id: string;
  name: string;
  sector: string;
  summary: string;
  finishes: FinishType[];
  featured?: boolean;
}

export const bagCatalog: BagProduct[] = [
  {
    id: "flour-mill",
    name: "Flour Mill Bags",
    sector: "Food & Milling",
    summary:
      "Clean, high-tensile HDPE and PP woven sacks built for atta, maida, semolina, and commercial flour distribution.",
    finishes: ["Laminated", "Unlaminated", "Multicolor"],
    featured: true,
  },
  {
    id: "rice",
    name: "Rice Bags",
    sector: "Grain & Milling",
    summary:
      "Breathable or moisture-shielded woven sacks protecting paddy, milled rice, and wholesale grain lots in transit.",
    finishes: ["Unlaminated", "Laminated", "Multicolor"],
    featured: true,
  },
  {
    id: "millets-packing",
    name: "Millets Packing Bags",
    sector: "Grain & Agro",
    summary:
      "Neat-stitched woven bags designed for finger millet, pearl millet, foxtail millet, and retail-ready grain packs.",
    finishes: ["Laminated", "Multicolor", "Unlaminated"],
    featured: true,
  },
  {
    id: "fried-gram",
    name: "Fried Gram Bags",
    sector: "Pulses & Food",
    summary:
      "Moisture-protective laminated and clean unlaminated sacks that keep roasted gram crisp through storage and transport.",
    finishes: ["Laminated", "Multicolor"],
  },
  {
    id: "cattle-feed",
    name: "Cattle Feed Bags",
    sector: "Animal Nutrition",
    summary:
      "Heavy-load woven sacks engineered for pelleted feed, oilcake, bran, and bulk dairy farm supply.",
    finishes: ["Laminated", "Unlaminated", "Multicolor"],
    featured: true,
  },
  {
    id: "fertilizer",
    name: "Fertilizer Bags",
    sector: "Agriculture",
    summary:
      "Moisture-barrier laminated and high-strength PP sacks for urea, NPK blends, and granular agricultural inputs.",
    finishes: ["Laminated", "Multicolor"],
    featured: true,
  },
  {
    id: "chemical",
    name: "Chemical Bags",
    sector: "Chemicals",
    summary:
      "Dependable containment for industrial salts, polymer resins, soda ash, and powdered chemical compounds.",
    finishes: ["Laminated", "Unlaminated"],
  },
  {
    id: "sem-powder",
    name: "SEM Powder Bags",
    sector: "Minerals & Construction",
    summary:
      "Fine-powder-tight laminated woven sacks built to prevent sifting and moisture ingress during mineral transport.",
    finishes: ["Laminated", "Unlaminated"],
  },
  {
    id: "rubber",
    name: "Rubber Bags",
    sector: "Industrial Rubber",
    summary:
      "Abrasion-resistant woven packaging built to handle raw rubber sheets, crumb rubber, and heavy industrial compounds.",
    finishes: ["Unlaminated", "Laminated"],
    featured: true,
  },
  {
    id: "rubber-balls",
    name: "Rubber Balls Packaging",
    sector: "Industrial & Sports",
    summary:
      "Tear-resistant bulk sacks tailored for molded rubber balls, industrial components, and warehouse handling.",
    finishes: ["Unlaminated", "Multicolor"],
  },
  {
    id: "textile",
    name: "Textile Bags",
    sector: "Apparel & Yarn",
    summary:
      "High-tear-resistance woven bales and sacks for yarn cones, fabric rolls, garments, and mill dispatches.",
    finishes: ["Unlaminated", "Laminated", "Multicolor"],
  },
];

export const finishSpecs: Record<
  FinishType,
  {
    title: string;
    badge: string;
    description: string;
    benefits: string[];
  }
> = {
  Laminated: {
    title: "PP Woven Laminated",
    badge: "Moisture & Sift Barrier",
    description:
      "Extrusion-coated polypropylene woven fabric that seals out humidity and prevents fine powder leakage.",
    benefits: [
      "Protects flour, SEM powder, fried gram, and fertilizers from moisture",
      "Smooth outer surface supports crisp branding and batch details",
      "Superior tear resistance under high stacking loads",
    ],
  },
  Unlaminated: {
    title: "PP Woven Unlaminated",
    badge: "Breathable & Heavy Duty",
    description:
      "Classic high-tenacity open-weave polypropylene allowing natural airflow while maintaining maximum load strength.",
    benefits: [
      "Ideal airflow for rice, paddy, rubber sheets, and textile bales",
      "Cost-effective strength for heavy industrial and agricultural freight",
      "High friction grip for stable warehouse pallet stacking",
    ],
  },
  Multicolor: {
    title: "Multicolor Printed Woven",
    badge: "Custom Brand Identity",
    description:
      "Vibrant multi-color flexographic printing directly on laminated or natural woven sacks for instant shelf recognition.",
    benefits: [
      "Sharp multicolor product graphics for retail & wholesale distribution",
      "Clear nutrition, weight, and mill branding on flour, rice, and feed",
      "Custom color coding across product grades and SKUs",
    ],
  },
};
