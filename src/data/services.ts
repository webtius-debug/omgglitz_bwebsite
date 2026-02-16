export interface Service {
  id: string;
  name: string;
  price: number;
  duration: number; // minutes
  category: ServiceCategory;
  description: string;
  benefits?: string[];
  process?: string;
  aftercare?: string;
}

export type ServiceCategory = 
  | "threading"
  | "waxing-honey"
  | "waxing-rica"
  | "waxing-rollon"
  | "waxing-bikini"
  | "bleach-detan"
  | "cleanup"
  | "facial"
  | "mani-pedi"
  | "hair";

export interface CategoryInfo {
  id: ServiceCategory;
  label: string;
  group: string;
}

export const categoryGroups = [
  { id: "hair", label: "Hair Services", group: "Hair" },
  { id: "threading", label: "Threading", group: "Hair Removal" },
  { id: "waxing-honey", label: "Honey Wax", group: "Waxing" },
  { id: "waxing-rica", label: "Rica Wax", group: "Waxing" },
  { id: "waxing-rollon", label: "Roll-on Wax", group: "Waxing" },
  { id: "waxing-bikini", label: "Bikini Wax", group: "Waxing" },
  { id: "bleach-detan", label: "Bleach & Detan", group: "Skin" },
  { id: "cleanup", label: "Cleanup", group: "Skin" },
  { id: "facial", label: "Facials", group: "Skin" },
  { id: "mani-pedi", label: "Mani-Pedi", group: "Nails" },
] as const;

export const homeCategories = [
  { id: "hair", label: "Hair", imageKey: "hair" },
  { id: "waxing", label: "Waxing", imageKey: "waxing" },
  { id: "facial", label: "Facials", imageKey: "skin" },
  { id: "mani-pedi", label: "Mani-Pedi", imageKey: "mani-pedi" },
  { id: "cleanup", label: "Cleanup", imageKey: "makeup" },
  { id: "threading", label: "Threading", imageKey: "bridal" },
  { id: "bleach-detan", label: "Bleach", imageKey: "spa" },
];

export const services: Service[] = [
  // Hair Services
  { id: "h1", name: "Haircut – Straight Cut", price: 300, duration: 30, category: "hair", description: "Clean, even-length haircut for a neat and classic look." },
  { id: "h2", name: "Haircut – U Cut", price: 500, duration: 40, category: "hair", description: "Soft U-shaped finish for natural movement and volume." },
  { id: "h3", name: "Haircut – V Cut", price: 500, duration: 40, category: "hair", description: "Sharp V-shaped back styling for a defined, stylish appearance." },
  { id: "h4", name: "Layer / Feather Cut", price: 600, duration: 45, category: "hair", description: "Layered haircut adding texture and bounce. Final pricing depends on hair length." },
  { id: "h5", name: "Butterfly Haircut", price: 800, duration: 50, category: "hair", description: "Modern layered style designed for volume and flow. Final pricing depends on hair length." },
  { id: "h6", name: "Kids Haircut", price: 200, duration: 20, category: "hair", description: "Comfortable and quick haircut for children. Pricing depends on style and detailing." },
  { id: "h7", name: "Hair Spa", price: 600, duration: 60, category: "hair", description: "Deep nourishment treatment for smoothness, shine, and scalp care. Pricing varies based on hair length." },
  { id: "h8", name: "Keratin Treatment", price: 3000, duration: 120, category: "hair", description: "Professional keratin smoothing treatment for frizz-free, manageable hair. Pricing varies based on hair length and thickness." },

  // Threading
  { id: "t1", name: "Threading", price: 30, duration: 10, category: "threading", description: "Professional eyebrow threading for perfect shape" },
  { id: "t2", name: "Upper Lip Threading", price: 30, duration: 5, category: "threading", description: "Quick and clean upper lip threading" },
  { id: "t3", name: "Chin Threading", price: 30, duration: 5, category: "threading", description: "Precise chin hair removal" },
  { id: "t4", name: "Forehead Threading", price: 30, duration: 5, category: "threading", description: "Smooth forehead threading" },

  // Waxing - Honey
  { id: "wh1", name: "Chin Wax", price: 50, duration: 10, category: "waxing-honey", description: "Gentle chin waxing with premium honey wax" },
  { id: "wh2", name: "Forehead Wax", price: 50, duration: 10, category: "waxing-honey", description: "Smooth forehead waxing" },
  { id: "wh3", name: "Upper Lip Wax", price: 50, duration: 5, category: "waxing-honey", description: "Quick upper lip waxing" },
  { id: "wh4", name: "Lower Lip Wax", price: 50, duration: 5, category: "waxing-honey", description: "Gentle lower lip waxing" },
  { id: "wh5", name: "Sidelock Wax", price: 99, duration: 10, category: "waxing-honey", description: "Clean sidelock waxing" },
  { id: "wh6", name: "Neck Wax", price: 189, duration: 15, category: "waxing-honey", description: "Professional neck waxing" },
  { id: "wh7", name: "Full Face Wax", price: 399, duration: 30, category: "waxing-honey", description: "Complete face waxing for silky smooth skin" },
  { id: "wh8", name: "Full Hand Wax (Honey)", price: 259, duration: 25, category: "waxing-honey", description: "Full arm waxing with honey wax" },
  { id: "wh9", name: "Full Leg Wax (Honey)", price: 700, duration: 30, category: "waxing-honey", description: "Full leg waxing with honey wax" },
  { id: "wh10", name: "Half Leg Wax (Honey)", price: 350, duration: 20, category: "waxing-honey", description: "Half leg waxing with honey wax" },
  { id: "wh11", name: "Underarms Wax (Honey)", price: 100, duration: 10, category: "waxing-honey", description: "Quick underarm waxing" },
  { id: "wh12", name: "Full Body Wax (Honey)", price: 1500, duration: 90, category: "waxing-honey", description: "Complete body waxing with premium honey wax" },

  // Waxing - Rica
  { id: "wr1", name: "Full Hand Wax (Rica)", price: 500, duration: 25, category: "waxing-rica", description: "Full arm waxing with premium Rica wax" },
  { id: "wr2", name: "Full Leg Wax (Rica)", price: 799, duration: 30, category: "waxing-rica", description: "Full leg waxing with Rica wax" },
  { id: "wr3", name: "Half Leg Wax (Rica)", price: 400, duration: 20, category: "waxing-rica", description: "Half leg waxing with Rica wax" },
  { id: "wr4", name: "Underarms (Rica)", price: 200, duration: 10, category: "waxing-rica", description: "Underarm waxing with Rica" },
  { id: "wr5", name: "Full Body Wax (Rica)", price: 1599, duration: 120, category: "waxing-rica", description: "Complete body waxing with premium Rica wax" },

  // Waxing - Roll-on
  { id: "wo1", name: "Full Hand Wax (Roll-on)", price: 499, duration: 25, category: "waxing-rollon", description: "Full arm waxing with roll-on wax" },
  { id: "wo2", name: "Full Leg Wax (Roll-on)", price: 999, duration: 30, category: "waxing-rollon", description: "Full leg waxing with roll-on wax" },
  { id: "wo3", name: "Half Leg Wax (Roll-on)", price: 550, duration: 20, category: "waxing-rollon", description: "Half leg waxing with roll-on wax" },
  { id: "wo4", name: "Underarms (Roll-on)", price: 199, duration: 10, category: "waxing-rollon", description: "Underarm waxing with roll-on" },
  { id: "wo5", name: "Full Body Wax (Roll-on)", price: 2499, duration: 120, category: "waxing-rollon", description: "Complete body waxing with roll-on wax" },

  // Bikini
  { id: "wb1", name: "Bikini Wax (Honey)", price: 999, duration: 30, category: "waxing-bikini", description: "Bikini waxing with honey wax" },
  { id: "wb2", name: "Bikini Wax (Rica)", price: 1299, duration: 30, category: "waxing-bikini", description: "Bikini waxing with premium Rica wax" },

  // Bleach & Detan
  { id: "bd1", name: "Face Bleach", price: 119, duration: 20, category: "bleach-detan", description: "Brightening face bleach" },
  { id: "bd2", name: "Detan", price: 219, duration: 25, category: "bleach-detan", description: "Professional de-tan treatment" },

  // Cleanup
  { id: "cu1", name: "Korean Cleanup", price: 649, duration: 45, category: "cleanup", description: "Korean-style deep cleansing cleanup" },
  { id: "cu2", name: "Fruit Cleanup", price: 579, duration: 40, category: "cleanup", description: "Refreshing fruit-based cleanup" },
  { id: "cu3", name: "Detan Cleanup", price: 579, duration: 40, category: "cleanup", description: "Detan cleanup for radiant skin" },
  { id: "cu4", name: "O3+ Detan Cleanup", price: 719, duration: 45, category: "cleanup", description: "Premium O3+ de-tan cleanup" },

  // Facials
  { id: "f1", name: "Korean HydraGlow Facial", price: 2389, duration: 90, category: "facial", description: "Luxurious 9-step Korean facial for glowing skin" },
  { id: "f2", name: "Insta Collagen Boost HydraGlow", price: 1899, duration: 75, category: "facial", description: "Collagen-boosting hydra glow facial" },
  { id: "f3", name: "Hydration Boost HydraGlow", price: 1899, duration: 75, category: "facial", description: "Deep hydration boost facial" },
  { id: "f4", name: "O3+ Shine & Glow Facial", price: 1249, duration: 60, category: "facial", description: "O3+ professional shine and glow facial" },
  { id: "f5", name: "Vitamin C Brightening Facial", price: 699, duration: 50, category: "facial", description: "Brightening facial with Vitamin C" },
  { id: "f6", name: "Skin Tightening Facial", price: 699, duration: 50, category: "facial", description: "Firming and skin tightening facial" },
  { id: "f7", name: "Golden Glow Facial", price: 1100, duration: 60, category: "facial", description: "Premium gold-infused glow facial" },
  { id: "f8", name: "Detan Facial", price: 699, duration: 50, category: "facial", description: "Deep detan facial treatment" },

  // Mani Pedi
  { id: "mp1", name: "Korean Mani-Pedi", price: 899, duration: 60, category: "mani-pedi", description: "Korean-style premium manicure & pedicure" },
  { id: "mp2", name: "Classic Mani-Pedi", price: 597, duration: 50, category: "mani-pedi", description: "Classic manicure & pedicure combo" },
  { id: "mp3", name: "O3+ Mani-Pedi", price: 1129, duration: 70, category: "mani-pedi", description: "Premium O3+ manicure & pedicure" },
  { id: "mp4", name: "Ice Cream Mani-Pedi", price: 799, duration: 55, category: "mani-pedi", description: "Fun ice cream-themed mani-pedi" },
];

export const stylists = [
  { id: "s1", name: "Priya Sharma", speciality: "Hair & Makeup", rating: 4.9, image: "" },
  { id: "s2", name: "Ananya Reddy", speciality: "Skin & Facial", rating: 4.8, image: "" },
  { id: "s3", name: "Meera Nair", speciality: "Waxing & Threading", rating: 4.7, image: "" },
  { id: "s4", name: "Kavya Patel", speciality: "Nails & Spa", rating: 4.9, image: "" },
];

export const timeSlots = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
  "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM",
  "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM",
  "05:00 PM", "05:30 PM", "06:00 PM", "06:30 PM",
  "07:00 PM", "07:30 PM",
];
