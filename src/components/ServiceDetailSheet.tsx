import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Service, ServiceCategory } from "@/data/services";
import { getServiceImage } from "@/data/serviceImages";
import { Clock, Check, Plus, Sparkles, Heart, Info, X, Share2 } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";
import { STORE_INFO } from "@/data/storeInfo";
import { toast } from "sonner";

// Extended service details
const serviceDetails: Record<ServiceCategory, { benefits: string[]; process: string; aftercare: string }> = {
  "threading": {
    benefits: ["Precise hair removal", "Long-lasting results (2-4 weeks)", "No chemicals used", "Exfoliates skin gently"],
    process: "Our trained aestheticians use pure cotton threads to remove unwanted hair from the root.",
    aftercare: "Avoid touching the area for a few hours. Apply aloe vera if needed."
  },
  "waxing-honey": {
    benefits: ["Natural ingredients", "Moisturizes skin", "Removes fine & coarse hair", "Results last 3-6 weeks"],
    process: "Premium honey wax is warmed and applied in the direction of hair growth, then removed with cloth strips.",
    aftercare: "Avoid hot showers and tight clothing for 24 hours. Apply soothing lotion."
  },
  "waxing-rica": {
    benefits: ["Less painful than regular wax", "Suitable for sensitive skin", "Titanium dioxide for protection", "No skin irritation"],
    process: "Rica wax is a premium Italian hard wax that adheres only to hair, not skin.",
    aftercare: "Keep the area clean and dry. Use fragrance-free moisturizer."
  },
  "waxing-rollon": {
    benefits: ["Hygienic application", "Even wax distribution", "Quick treatment time", "Professional results"],
    process: "Using a specialized roll-on applicator, warm wax is evenly applied to the skin.",
    aftercare: "Avoid heat and friction for 24 hours. Apply post-wax cooling gel."
  },
  "waxing-bikini": {
    benefits: ["Smooth, clean results", "Long-lasting (4-6 weeks)", "Reduces hair regrowth over time", "Boosts confidence"],
    process: "Our experienced aestheticians ensure maximum comfort and privacy with premium wax.",
    aftercare: "Wear loose cotton clothing. Avoid swimming for 48 hours."
  },
  "bleach-detan": {
    benefits: ["Brightens skin tone", "Removes tan & sun damage", "Evens out complexion", "Instant visible results"],
    process: "A specially formulated bleach or detan cream is applied with a soothing massage.",
    aftercare: "Avoid sun exposure for 24 hours. Use SPF 30+ sunscreen."
  },
  "cleanup": {
    benefits: ["Deep cleanses pores", "Removes blackheads & whiteheads", "Improves skin texture", "Instant glow"],
    process: "Includes cleansing, exfoliation, steam, extraction, and a hydrating mask.",
    aftercare: "Skip heavy makeup for 24 hours. Apply sunscreen before going out."
  },
  "facial": {
    benefits: ["Deep hydration", "Anti-aging properties", "Stress relief", "Radiant, glowing skin"],
    process: "Signature facials include double cleansing, exfoliation, masks, massage, and serums.",
    aftercare: "Let serums absorb fully. Avoid makeup for 6 hours. Stay hydrated."
  },
  "mani-pedi": {
    benefits: ["Improves nail health", "Softens hands & feet", "Relaxing experience", "Beautiful nail finish"],
    process: "Includes nail shaping, cuticle care, exfoliation, massage, and polish application.",
    aftercare: "Allow polish to dry completely. Apply cuticle oil daily."
  },
  "hair": {
    benefits: ["Professional styling", "Healthy hair maintenance", "Boosts confidence", "Long-lasting results"],
    process: "Our trained stylists assess your hair type and desired look before cutting and styling.",
    aftercare: "Use recommended shampoo and conditioner. Avoid heat styling for 24 hours after treatment."
  },
};

interface Props {
  service: Service | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ServiceDetailContent = ({ service, isInCart, onAddRemove, onClose, image, details }: {
  service: Service; isInCart: boolean; onAddRemove: () => void; onClose: () => void; image: string; details: typeof serviceDetails[ServiceCategory];
}) => {
  const handleShare = async () => {
    const url = `https://${STORE_INFO.domain}/services`;
    const text = `Check out ${service.name} at OMGGlitz - ₹${service.price}`;
    try {
      await navigator.share({ title: service.name, text, url });
    } catch {
      navigator.clipboard.writeText(`${text} - ${url}`);
      toast.success("Link copied!");
    }
  };

  return (
    <>
      <div className="relative h-40 md:h-48 w-full rounded-t-lg overflow-hidden">
        <img src={image} alt={service.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
        <button onClick={handleShare} className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background">
          <Share2 className="w-4 h-4 text-foreground" />
        </button>
      </div>
      <div className="p-5 -mt-8 relative">
        <div className="text-left mb-4">
          <h3 className="text-lg font-bold text-foreground">{service.name}</h3>
          <p className="text-sm text-muted-foreground mt-1">{service.description}</p>
        </div>
        <div className="flex items-center gap-4 mb-5">
          <span className="text-xl font-bold text-foreground">₹{service.price}</span>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground bg-secondary px-3 py-1.5 rounded-full">
            <Clock className="w-3.5 h-3.5" /> {service.duration} min
          </span>
        </div>
        <div className="mb-5">
          <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2"><Sparkles className="w-4 h-4 text-primary" /> Benefits</h4>
          <ul className="grid gap-1.5">
            {details.benefits.map((b, i) => (
              <motion.li key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-4 h-4 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0"><Check className="w-2.5 h-2.5 text-primary" /></div>
                {b}
              </motion.li>
            ))}
          </ul>
        </div>
        <div className="mb-5">
          <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2"><Heart className="w-4 h-4 text-primary" /> What to Expect</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">{details.process}</p>
        </div>
        <div className="mb-4">
          <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2"><Info className="w-4 h-4 text-primary" /> Aftercare Tips</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">{details.aftercare}</p>
        </div>
        <button onClick={() => { onAddRemove(); onClose(); }} className={`w-full py-3 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 ${isInCart ? "bg-secondary text-foreground" : "gradient-primary text-primary-foreground"}`}>
          {isInCart ? <><Check className="w-4 h-4" /> Added to Cart</> : <><Plus className="w-4 h-4" /> Add to Cart — ₹{service.price}</>}
        </button>
      </div>
    </>
  );
};

const ServiceDetailSheet = ({ service, open, onOpenChange }: Props) => {
  const { items, addItem, removeItem } = useCart();
  const isMobile = useIsMobile();
  if (!service) return null;

  const isInCart = items.some((i) => i.id === service.id);
  const image = getServiceImage(service.id, service.category);
  const details = serviceDetails[service.category];
  const handleAddRemove = () => { isInCart ? removeItem(service.id) : addItem(service); };

  if (!isMobile) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md p-0 overflow-hidden rounded-2xl">
          <button onClick={() => onOpenChange(false)} className="absolute right-3 top-3 z-10 w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background">
            <X className="w-4 h-4 text-foreground" />
          </button>
          <div className="max-h-[80vh] overflow-y-auto scrollbar-thin">
            <ServiceDetailContent service={service} isInCart={isInCart} onAddRemove={handleAddRemove} onClose={() => onOpenChange(false)} image={image} details={details} />
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-[85vh] rounded-t-3xl p-0 overflow-hidden">
        <div className="h-full overflow-y-auto scrollbar-thin">
          <ServiceDetailContent service={service} isInCart={isInCart} onAddRemove={handleAddRemove} onClose={() => onOpenChange(false)} image={image} details={details} />
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default ServiceDetailSheet;
