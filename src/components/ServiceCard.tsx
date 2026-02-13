import { useState } from "react";
import { Clock, Plus, Check, Share2 } from "lucide-react";
import { Service } from "@/data/services";
import { getServiceImage } from "@/data/serviceImages";
import { useCart } from "@/contexts/CartContext";
import { motion } from "framer-motion";
import ConfettiPop from "./ConfettiPop";
import { STORE_INFO } from "@/data/storeInfo";
import { toast } from "sonner";

interface Props {
  service: Service;
  onViewDetails?: (service: Service) => void;
  variant?: "default" | "compact";
}

const ServiceCard = ({ service, onViewDetails, variant = "default" }: Props) => {
  const { items, addItem, removeItem } = useCart();
  const [showConfetti, setShowConfetti] = useState(false);
  const [hasAddedBefore, setHasAddedBefore] = useState(false);
  
  const isInCart = items.some((i) => i.id === service.id);
  const image = getServiceImage(service.id, service.category);

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isInCart) {
      removeItem(service.id);
    } else {
      if (!hasAddedBefore) {
        setShowConfetti(true);
        setHasAddedBefore(true);
      }
      addItem(service);
    }
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = `https://${STORE_INFO.domain}/services`;
    const text = `Check out ${service.name} at OMGGlitz - ₹${service.price}`;
    try {
      await navigator.share({ title: service.name, text, url });
    } catch {
      navigator.clipboard.writeText(`${text} - ${url}`);
      toast.success("Link copied!");
    }
  };

  if (variant === "compact") {
    return (
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        <div className="relative h-32 w-full cursor-pointer" onClick={() => onViewDetails?.(service)}>
          <img src={image} alt={service.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
        </div>
        <div className="p-3 flex items-center justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-sm text-foreground truncate">{service.name}</h4>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-sm font-bold text-foreground">₹{service.price}</span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                {service.duration} min
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <button onClick={handleShare} className="p-1.5 text-muted-foreground hover:text-foreground rounded-lg transition-colors">
              <Share2 className="w-3.5 h-3.5" />
            </button>
            <div className="relative">
              <button
                onClick={handleAddClick}
                className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                  isInCart ? "bg-primary text-primary-foreground" : "border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                }`}
              >
                {isInCart ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </button>
              <ConfettiPop trigger={showConfetti} onComplete={() => setShowConfetti(false)} />
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-lg transition-all">
      <div className="relative h-44 md:h-52 w-full cursor-pointer group overflow-hidden" onClick={() => onViewDetails?.(service)}>
        <img src={image} alt={service.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 via-foreground/30 to-transparent" />
        <div className="absolute top-4 right-4 flex items-center gap-1 bg-background/80 backdrop-blur-sm text-foreground text-xs font-medium px-2.5 py-1 rounded-full">
          <Clock className="w-3 h-3" />
          {service.duration} min
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-base text-foreground">{service.name}</h4>
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{service.description}</p>
          </div>
          <div className="relative flex-shrink-0">
            <button
              onClick={handleAddClick}
              className={`min-w-[72px] px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                isInCart ? "bg-primary text-primary-foreground" : "border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              }`}
            >
              {isInCart ? "Added" : "ADD"}
            </button>
            <ConfettiPop trigger={showConfetti} onComplete={() => setShowConfetti(false)} />
          </div>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <span className="text-lg font-bold text-foreground">₹{service.price}</span>
          {service.price > 500 && (
            <>
              <span className="text-xs text-muted-foreground line-through">₹{Math.round(service.price * 1.2)}</span>
              <span className="text-xs font-semibold text-primary bg-accent px-2 py-0.5 rounded">17% Off</span>
            </>
          )}
        </div>
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
          <button onClick={() => onViewDetails?.(service)} className="text-primary text-sm font-semibold hover:underline">VIEW DETAILS</button>
          <button onClick={handleShare} className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors">
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
