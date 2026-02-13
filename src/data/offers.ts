import { Service, services } from "./services";

export interface Offer {
  id: string;
  name: string;
  price: number;
  image: string;
  includedServiceNames: string[];
  description: string;
}

// Parsed from the offer image filenames
export const offers: Offer[] = [
  {
    id: "offer-1",
    name: "Express Facial + D-Tan + Threading",
    price: 599,
    image: "/pictures/offers/offer-1.jpeg",
    includedServiceNames: ["Detan Facial", "Detan", "Threading"],
    description: "Glow Facial + D-Tan Treatment + Precision Threading",
  },
  {
    id: "offer-2",
    name: "Complete Honey Care Package",
    price: 999,
    image: "/pictures/offers/offer-2.jpeg",
    includedServiceNames: ["Detan Facial", "Detan", "Full Hand Wax (Honey)", "Full Leg Wax (Honey)", "Threading"],
    description: "Facial + D-Tan + Hand Wax (Honey) + Leg Wax (Honey) + Threading",
  },
  {
    id: "offer-3",
    name: "Glowsi Premium Care Package",
    price: 1399,
    image: "/pictures/offers/offer-3.jpeg",
    includedServiceNames: ["Golden Glow Facial", "Detan", "Full Hand Wax (Honey)", "Full Leg Wax (Honey)", "Threading"],
    description: "Glowsi Facial + D-Tan + Hand Wax + Full Leg Wax + Haircut + Threading",
  },
  {
    id: "offer-4",
    name: "Complete Smooth Glow Package",
    price: 1999,
    image: "/pictures/offers/offer-4.jpeg",
    includedServiceNames: ["Detan Facial", "Detan", "Threading", "Full Hand Wax (Rica)", "Full Leg Wax (Rica)", "Bikini Wax (Honey)"],
    description: "Facial + D-Tan + Eyebrow + Hand Wax + Full Leg Wax + Bikini Wax",
  },
  {
    id: "offer-5",
    name: "Glowing Facial Premium Package",
    price: 2999,
    image: "/pictures/offers/offer-5.jpeg",
    includedServiceNames: ["Korean HydraGlow Facial", "Detan", "Threading", "Full Hand Wax (Rica)", "Full Leg Wax (Rica)", "Underarms (Rica)"],
    description: "Glowing Facial + D-Tan + Threading + Eyebrow + Haircut + Rica Wax (Full Hand & Full Leg) + Underarms + Hair Spa",
  },
  {
    id: "offer-6",
    name: "White Glowing Korean Facial Package",
    price: 2999,
    image: "/pictures/offers/offer-6.jpeg",
    includedServiceNames: ["Korean HydraGlow Facial", "Detan", "Threading", "Full Hand Wax (Rica)", "Full Leg Wax (Rica)", "Underarms (Roll-on)", "Bikini Wax (Rica)"],
    description: "Korean White Glow Facial + D-Tan + Eyebrow + Hand Wax + Full Leg Rica Wax + Underarm Roll-On + Bikini Peel-Off Wax",
  },
];

// Resolve offer's included service names to actual Service objects
export const getOfferServices = (offer: Offer): Service[] => {
  return offer.includedServiceNames
    .map((name) => services.find((s) => s.name === name))
    .filter((s): s is Service => s !== undefined);
};
