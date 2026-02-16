// Maps each service ID to its real picture from /pictures/services/
export const serviceImages: Record<string, string> = {
  // Hair Services
  h1: "/pictures/services/straight_haircut.png",
  h2: "/pictures/services/u_cut_haircut.png",
  h3: "/pictures/services/v_cut_haircut.png",
  h4: "/pictures/services/layer_feather_cut.png",
  h5: "/pictures/services/butterfly_haircut.png",
  h6: "/pictures/services/kids_haircut.png",
  h7: "/pictures/services/hair_spa.png",
  h8: "/pictures/services/keratin_treatment.png",

  // Threading
  t1: "/pictures/services/threading.png",
  t2: "/pictures/services/upperlip_threading.png",
  t3: "/pictures/services/chin_threading.png",
  t4: "/pictures/services/forehead_threading.png",

  // Waxing - Honey
  wh1: "/pictures/services/chin_wax.png",
  wh2: "/pictures/services/forehead_wax.png",
  wh3: "/pictures/services/upperlip_wax.png",
  wh4: "/pictures/services/lowerlip_wax.png",
  wh5: "/pictures/services/side_lock_wax.png",
  wh6: "/pictures/services/full_neck_wax_honey.png",
  wh7: "/pictures/services/full_face_wax.png",
  wh8: "/pictures/services/full_hand_wax_honey.png",
  wh9: "/pictures/services/full_leg_wax_honey.png",
  wh10: "/pictures/services/half_leg_wax_honey.png",
  wh11: "/pictures/services/underarms_wax.png",
  wh12: "/pictures/services/fullbody_wax_honey.png",

  // Waxing - Rica
  wr1: "/pictures/services/full_hand_wax_rica.png",
  wr2: "/pictures/services/full_leg_wax_rica.png",
  wr3: "/pictures/services/half_leg_wax_rica.png",
  wr4: "/pictures/services/Underarm_wax_rica.png",
  wr5: "/pictures/services/full_body_wax_rica.png",

  // Waxing - Roll-on
  wo1: "/pictures/services/full_hand_wax_rollon.png",
  wo2: "/pictures/services/full_leg_wax_rollon.png",
  wo3: "/pictures/services/half_leg_wax_rollon.png",
  wo4: "/pictures/services/Underarm_wax_rollon.png",
  wo5: "/pictures/services/full_body_wax_rollon.png",

  // Bikini
  wb1: "/pictures/services/bikini_wax_honey.png",
  wb2: "/pictures/services/bikini_wax_rica.png",

  // Bleach & Detan
  bd1: "/pictures/services/face_bleach.png",
  bd2: "/pictures/services/detan.png",

  // Cleanup
  cu1: "/pictures/services/korean_clean_up.png",
  cu2: "/pictures/services/fruit_cleanup.png",
  cu3: "/pictures/services/detan_cleanup.png",
  cu4: "/pictures/services/o3+_detan_cleanup.png",

  // Facials
  f1: "/pictures/services/korean_hydraglow_facial.png",
  f2: "/pictures/services/Insta_collagen_boost_hydraglow_facial.png",
  f3: "/pictures/services/Hydration_boost_hydraglow_facial.png",
  f4: "/pictures/services/o3_+shine_and_glow_facial.png",
  f5: "/pictures/services/Vitamin_C_brightening_facial.png",
  f6: "/pictures/services/Skin_tightening_facial.png",
  f7: "/pictures/services/Golden_glow_facial.png",
  f8: "/pictures/services/Detan_facial.png",

  // Mani-Pedi
  mp1: "/pictures/services/Korean_mani_pedi.png",
  mp2: "/pictures/services/classic_mani_pedi.png",
  mp3: "/pictures/services/o3_mani_pedi.png",
  mp4: "/pictures/services/Ice_cream_mani_pedi.png",
};

// Fallback: category-level images (first service image per category)
export const categoryFallbackImages: Record<string, string> = {
  hair: "/pictures/services/straight_haircut.png",
  threading: "/pictures/services/threading.png",
  "waxing-honey": "/pictures/services/full_hand_wax_honey.png",
  "waxing-rica": "/pictures/services/full_hand_wax_rica.png",
  "waxing-rollon": "/pictures/services/full_hand_wax_rollon.png",
  "waxing-bikini": "/pictures/services/bikini_wax_honey.png",
  "bleach-detan": "/pictures/services/face_bleach.png",
  cleanup: "/pictures/services/korean_clean_up.png",
  facial: "/pictures/services/korean_hydraglow_facial.png",
  "mani-pedi": "/pictures/services/Korean_mani_pedi.png",
};

export const getServiceImage = (serviceId: string, category: string): string => {
  return serviceImages[serviceId] || categoryFallbackImages[category] || "/pictures/services/threading.png";
};
