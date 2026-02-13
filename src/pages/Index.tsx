import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, Star, ArrowRight, Sparkles, Instagram, TrendingUp, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { homeCategories, Service, services as staticServices } from "@/data/services";
import { offers } from "@/data/offers";
import { STORE_INFO, BRANCHES } from "@/data/storeInfo";
import CategoryCircle from "@/components/CategoryCircle";
import ServiceCard from "@/components/ServiceCard";
import ServiceDetailSheet from "@/components/ServiceDetailSheet";
import OfferCarousel from "@/components/OfferCarousel";
import OfferDetailSheet from "@/components/OfferDetailSheet";

import heroBanner from "@/assets/hero-banner.jpg";
import catHair from "@/assets/cat-hair.jpg";
import catSkin from "@/assets/cat-skin.jpg";
import catMakeup from "@/assets/cat-makeup.jpg";
import catSpa from "@/assets/cat-spa.jpg";
import catBridal from "@/assets/cat-bridal.jpg";
import catWaxing from "@/assets/cat-waxing.jpg";
import catManiPedi from "@/assets/cat-mani-pedi.jpg";

const catImages: Record<string, string> = {
  hair: catHair, skin: catSkin, makeup: catMakeup, spa: catSpa, bridal: catBridal, waxing: catWaxing, "mani-pedi": catManiPedi,
};

// The "Glowing Facial Premium Package" offer
const trendingOffer = offers.find((o) => o.id === "offer-5")!;

const Index = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [heroOfferOpen, setHeroOfferOpen] = useState(false);

  const featuredServices = staticServices.filter((s) =>
    ["facial", "mani-pedi", "cleanup", "waxing-rica"].includes(s.category)
  ).slice(0, 4);

  const handleViewDetails = (service: Service) => {
    setSelectedService(service);
    setDetailOpen(true);
  };

  return (
    <div className="safe-bottom">
      {/* Header - mobile only */}
      <div className="md:hidden gradient-hero px-4 pt-4 pb-6 rounded-b-3xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <img src="/logo.jpeg" alt="OMGGlitz Logo" className="w-10 h-10 rounded-full object-cover border-2 border-primary-foreground/30" />
            <div>
              <h1 className="font-display text-xl font-bold text-primary-foreground">OMGGlitz</h1>
              <div className="flex items-center gap-1 text-primary-foreground/80 text-xs mt-0.5">
                <MapPin className="w-3 h-3" />
                <span>Uttarahalli, Bengaluru</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a href={STORE_INFO.instagram} target="_blank" rel="noopener noreferrer" className="p-2 bg-primary-foreground/20 rounded-full">
              <Instagram className="w-4 h-4 text-primary-foreground" />
            </a>
            <div className="flex items-center gap-1 bg-primary-foreground/20 rounded-full px-3 py-1.5">
              <Star className="w-3 h-3 text-primary-foreground fill-primary-foreground" />
              <span className="text-xs font-semibold text-primary-foreground">4.9</span>
            </div>
          </div>
        </div>
        <Link to="/services" className="flex items-center gap-2 bg-primary-foreground/20 backdrop-blur-sm rounded-xl px-4 py-3 text-primary-foreground/80 text-sm">
          <Search className="w-4 h-4" />
          <span>Search for services...</span>
        </Link>
      </div>

      {/* Hero Banner - Glowing Facial Premium Package */}
      <div className="px-4 md:px-0 -mt-2 md:mt-0">
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="relative rounded-2xl md:rounded-none overflow-hidden h-44 md:h-80 lg:h-96">
          <img src={trendingOffer.image} alt="Glowing Facial Premium Package" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/30 to-transparent" />
          {/* Shine overlay effect */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              className="absolute -inset-full w-[200%] h-full"
              style={{
                background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.15) 45%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0.15) 55%, transparent 60%)",
              }}
              animate={{ x: ["0%", "100%"] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 4, ease: "easeInOut" }}
            />
          </div>
          <div className="absolute bottom-4 left-4 md:bottom-12 md:left-12 lg:left-20">
            <p className="text-primary-foreground/90 text-xs md:text-sm font-medium flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> Trending Now
            </p>
            <h2 className="font-display text-xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mt-1 md:mt-2">
              Glowing Facial<br className="md:hidden" /> Premium Package
            </h2>
            <p className="text-primary-foreground/80 text-sm md:text-lg mt-0.5 md:mt-2">Complete Glow Package @ ₹{trendingOffer.price}</p>
            <button
              onClick={() => setHeroOfferOpen(true)}
              className="inline-flex items-center gap-2 mt-3 md:mt-4 gradient-primary text-primary-foreground text-sm md:text-base font-semibold px-5 py-2.5 md:px-6 md:py-3 rounded-xl hover:opacity-90 transition-opacity shadow-lg"
            >
              Book Now <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>

      <div className="px-4 md:px-8 lg:px-12 max-w-7xl mx-auto">
        {/* Categories */}
        <section className="mt-6 md:mt-10">
          <h3 className="font-display text-lg md:text-2xl font-semibold text-foreground mb-4 md:mb-6">Services You'll Love</h3>
          <div className="relative">
            <div className="flex gap-5 md:gap-8 overflow-x-auto pb-2 scrollbar-hide md:justify-start lg:justify-center">
              {homeCategories.map((cat) => (
                <CategoryCircle key={cat.id} label={cat.label} image={catImages[cat.imageKey] || catHair} to={`/services?cat=${cat.id}`} />
              ))}
            </div>
            <div className="absolute right-0 top-0 bottom-2 w-10 bg-gradient-to-l from-background to-transparent pointer-events-none md:hidden" />
          </div>
        </section>

        {/* Offers Carousel */}
        <section className="mt-8 md:mt-12">
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <h3 className="font-display text-lg md:text-2xl font-semibold text-foreground">Special Offers</h3>
            <Link to="/services?cat=offers" className="text-sm md:text-base text-primary font-semibold flex items-center gap-1 hover:underline">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <OfferCarousel />
        </section>

        {/* Trending */}
        <section className="mt-8 md:mt-12">
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <h3 className="font-display text-lg md:text-2xl font-semibold text-foreground">Trending Now</h3>
            <Link to="/services" className="text-sm md:text-base text-primary font-semibold flex items-center gap-1 hover:underline">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {featuredServices.map((s) => (
              <ServiceCard key={s.id} service={s} onViewDetails={handleViewDetails} />
            ))}
          </div>
        </section>

        {/* Location & Instagram Footer */}
        <section className="mt-10 mb-6">
          <div className="bg-card rounded-2xl border border-border p-5 space-y-4">
            <h3 className="font-display text-base font-semibold text-foreground">Our Branches</h3>
            {BRANCHES.map((b) => (
              <a key={b.name} href={b.mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-foreground">{b.name}</span>
                  <p className="text-xs mt-0.5">{b.address}</p>
                </div>
              </a>
            ))}
            <div className="flex items-center gap-3 pt-2 border-t border-border">
              <a href={STORE_INFO.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <Instagram className="w-5 h-5 text-primary flex-shrink-0" />
                <span>{STORE_INFO.instagramHandle}</span>
              </a>
              <a href={`tel:${STORE_INFO.phone}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors ml-auto">
                <Phone className="w-4 h-4 text-primary" />
                <span>{STORE_INFO.phone}</span>
              </a>
            </div>
          </div>
        </section>
      </div>

      <ServiceDetailSheet service={selectedService} open={detailOpen} onOpenChange={setDetailOpen} />
      <OfferDetailSheet offer={trendingOffer} open={heroOfferOpen} onOpenChange={setHeroOfferOpen} />
    </div>
  );
};

export default Index;
