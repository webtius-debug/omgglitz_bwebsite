export interface Branch {
  name: string;
  label: string;
  address: string;
  mapUrl: string;
  lat: number;
  lng: number;
  isMain?: boolean;
}

export const BRANCHES: Branch[] = [
  {
    name: "Uttarahalli (Main Branch)",
    label: "Uttarahalli",
    address: "Shop No 2, OMG Juice Garden, 584/585, 18th Main Rd, Poorna Prajna Layout, Purnapragnya Layout, Poornapragna Housing Society L, Uttarahalli Hobli, Bengaluru, Karnataka 560061",
    mapUrl: "https://maps.app.goo.gl/ejaJ3wcC43AFzatZ7",
    lat: 12.8963,
    lng: 77.5497,
    isMain: true,
  },
  {
    name: "Ramanjeneeya Nagar Branch",
    label: "Ramanjeneeya Nagar",
    address: "Cake Kraft, Park, 15, 5th Main Road, 6th Cross Rd, opp. Ramanjaneya Nagara, Sarvabhoumanagara, Chikkalasandra, Bengaluru, Karnataka 560061",
    mapUrl: "https://maps.app.goo.gl/9A53mkWn28jsmFYw8?g_st=ac",
    lat: 12.9102,
    lng: 77.5560,
  },
  {
    name: "Global Village Branch",
    label: "Global Village",
    address: "Omg Glitz Global Village Branch - Sizzling Spices Food Court, RV College Post, 01, Global Village Rd, near Karnataka Bank, BEML Layout, Mylasandra, Bengaluru, Karnataka 560059",
    mapUrl: "https://maps.app.goo.gl/A1miicjhU8dn7JrU7?g_st=ac",
    lat: 12.9236,
    lng: 77.4983,
  },
];

export const STORE_INFO = {
  name: "OMGGlitz",
  domain: "omgglitz.in",
  phone: "7795237275",
  whatsappNumber: "917795237275",
  instagram: "https://www.instagram.com/omgglitzsalon?igsh=MmhvNXcxN2FiOXpy",
  instagramHandle: "@omgglitzsalon",
  // Convenience: main branch info
  address: BRANCHES[0].address,
  mapUrl: BRANCHES[0].mapUrl,
};
