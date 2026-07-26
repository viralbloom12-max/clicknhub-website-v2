import { assets } from "./assets";

/** Client logos for the trusted-by carousel and Our Work page. */
export const clients = [
  { name: "Zeal Environmental Technologies", logo: assets.clients.zealEnvironmental, industry: "Environmental Technology" },
  { name: "Luxe Loc & Braid Studio", logo: assets.clients.luxeLoc, industry: "Beauty & Local Business" },
  { name: "Tecoll", logo: assets.clients.tecoll, industry: "Technology" },
  { name: "iSenseHUB", logo: assets.clients.isenseHub, industry: "Technology" },
  { name: "Zeal Family Services", logo: assets.clients.zealFamily, industry: "Professional Services" },
  { name: "GD Supply Chains", logo: assets.clients.gdSupply, industry: "Logistics" },
  { name: "Pen Publishers", logo: assets.clients.penPublishers, industry: "Publishing" },
  { name: "Sifa Prime", logo: assets.clients.sifaPrime, industry: "Real Estate" },
  { name: "TeePhlow", logo: assets.clients.teephlow, industry: "Entertainment" },
] as const;
