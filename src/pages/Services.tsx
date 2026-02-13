import { useState, useMemo, useRef, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Search, ArrowLeft, ShoppingBag } from "lucide-react";
import { categoryGroups, Service, services as staticServices } from "@/data/services";
import { offers, Offer } from "@/data/offers";
import ServiceCard from "@/components/ServiceCard";
import ServiceDetailSheet from "@/components/ServiceDetailSheet";
import OfferDetailSheet from "@/components/OfferDetailSheet";
import { useCart } from "@/contexts/CartContext";
import { motion } from "framer-motion";
import { getServiceImage } from "@/data/serviceImages";

const allFilter = { id: "all", label: "All", group: "" } as const;
const offersFilter = { id: "offers", label: "🎁 Offers", group: "" } as const;

const Services = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get("cat") || "all";
  const [activeFilter, setActiveFilter] = useState(initialCat);
  const [search, setSearch] = useState("");
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
  const [offerDetailOpen, setOfferDetailOpen] = useState(false);
  const { totalPrice, itemCount } = useCart();
  const services = staticServices;
  const filtersRef = useRef<HTMLDivElement>(null);

  const filters = [allFilter, offersFilter, ...categoryGroups];

  // Auto-scroll active filter tab into view
  useEffect(() => {
    if (filtersRef.current) {
      const activeBtn = filtersRef.current.querySelector(`[data-filter-id="${activeFilter}"]`) as HTMLElement;
      if (activeBtn) {
        activeBtn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    }
  }, [activeFilter]);

  const filteredServices = useMemo(() => {
    if (activeFilter === "offers") return [];
    let result = services;
    if (activeFilter !== "all") {
      if (activeFilter === "waxing") {
        result = result.filter((s) => s.category.startsWith("waxing"));
      } else {
        result = result.filter((s) => s.category === activeFilter || s.category.startsWith(activeFilter));
      }
    }
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((s) => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q));
    }
    return result;
  }, [activeFilter, search, services]);

  const handleFilter = (id: string) => {
    setActiveFilter(id);
    if (id === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ cat: id });
    }
  };

  const handleViewDetails = (service: Service) => {
    setSelectedService(service);
    setDetailOpen(true);
  };

  return (
    <div className="safe-bottom">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="flex items-center gap-3 px-4 py-3 max-w-7xl mx-auto">
          <Link to="/" className="p-2 -ml-2 hover:bg-muted rounded-xl transition-colors md:hidden">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </Link>
          <div className="flex-1 relative max-w-xl">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search services..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-secondary rounded-xl pl-9 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </div>
        <div className="relative max-w-7xl mx-auto">
          <div ref={filtersRef} className="flex gap-2 px-4 pb-3 overflow-x-auto scrollbar-hide">
            {filters.map((f) => (
              <button
                key={f.id}
                data-filter-id={f.id}
                onClick={() => handleFilter(f.id)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all ${
                  activeFilter === f.id
                    ? "gradient-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-muted border border-border"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="absolute right-0 top-0 bottom-3 w-8 bg-gradient-to-l from-background to-transparent pointer-events-none md:hidden" />
        </div>
      </div>

      {/* Content */}
      <div className="px-4 md:px-8 lg:px-12 py-4 md:py-6 max-w-7xl mx-auto">
        {activeFilter === "offers" ? (
          <>
            <p className="text-sm text-muted-foreground mb-4">{offers.length} offers available</p>
            <div className="grid gap-4 md:gap-6 md:grid-cols-2 lg:grid-cols-3">
              {offers.map((offer) => (
                <motion.div key={offer.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <button
                    onClick={() => { setSelectedOffer(offer); setOfferDetailOpen(true); }}
                    className="w-full text-left focus:outline-none group"
                  >
                    <div className="relative rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-border bg-card">
                      <img
                        src={offer.image}
                        alt={offer.name}
                        className="w-full aspect-[4/5] object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent p-4">
                        <h4 className="font-display text-sm font-bold text-primary-foreground leading-tight">{offer.name}</h4>
                        <p className="text-primary-foreground/90 text-lg font-bold mt-1">₹{offer.price}</p>
                      </div>
                    </div>
                  </button>
                </motion.div>
              ))}
            </div>
          </>
        ) : (
          <>
            <p className="text-sm text-muted-foreground mb-4">{filteredServices.length} services found</p>
            <div className="grid gap-4 md:gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((s) => (
                <ServiceCard key={s.id} service={s} onViewDetails={handleViewDetails} />
              ))}
            </div>
          </>
        )}
      </div>

      <ServiceDetailSheet service={selectedService} open={detailOpen} onOpenChange={setDetailOpen} />
      <OfferDetailSheet offer={selectedOffer} open={offerDetailOpen} onOpenChange={setOfferDetailOpen} />

      {/* Floating cart bar */}
      {itemCount > 0 && (
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-20 md:bottom-6 left-4 right-4 max-w-md mx-auto z-40"
        >
          <Link
            to="/cart"
            className="gradient-primary rounded-xl px-4 py-2.5 flex items-center justify-between text-primary-foreground shadow-lg"
          >
            <span className="font-medium text-sm">{itemCount} service{itemCount > 1 ? "s" : ""}</span>
            <span className="font-bold text-sm">₹{totalPrice} →</span>
          </Link>
        </motion.div>
      )}
    </div>
  );
};

export default Services;
