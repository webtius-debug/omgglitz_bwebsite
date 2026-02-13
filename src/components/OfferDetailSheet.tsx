import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Offer, getOfferServices } from "@/data/offers";
import { getServiceImage } from "@/data/serviceImages";
import { Clock, Check, Plus, Tag, Share2, X } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useIsMobile } from "@/hooks/use-mobile";
import { STORE_INFO } from "@/data/storeInfo";
import { toast } from "sonner";

interface Props {
  offer: Offer | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const OfferDetailContent = ({ offer, onClose }: { offer: Offer; onClose: () => void }) => {
  const { items, addItem, removeItem } = useCart();
  const includedServices = getOfferServices(offer);

  const offerId = `offer-${offer.id}`;
  const inCart = items.some((i) => i.id === offerId);

  const handleToggle = () => {
    if (inCart) {
      removeItem(offerId);
      toast.info("Removed offer from cart");
    } else {
      const totalDuration = includedServices.reduce((sum, s) => sum + s.duration, 0);
      addItem({ id: offerId, name: offer.name, price: offer.price, duration: totalDuration, type: "offer" } as any);
      toast.success("Added offer to cart! 🎉");
    }
  };

  const handleShare = async () => {
    const url = `https://${STORE_INFO.domain}`;
    const text = `Check out this amazing deal at OMGGlitz! ${offer.name} @ ₹${offer.price}`;
    try {
      await navigator.share({ title: offer.name, text, url });
    } catch {
      navigator.clipboard.writeText(`${text} - ${url}`);
      toast.success("Link copied!");
    }
  };

  const originalPrice = includedServices.reduce((sum, s) => sum + s.price, 0);
  const totalDuration = includedServices.reduce((sum, s) => sum + s.duration, 0);

  return (
    <>
      <div className="relative w-full">
        <img src={offer.image} alt={offer.name} className="w-full aspect-[4/5] max-h-72 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        <button
          onClick={handleShare}
          className="absolute top-3 right-12 z-10 w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background"
        >
          <Share2 className="w-4 h-4 text-foreground" />
        </button>
      </div>

      <div className="p-5 -mt-10 relative">
        <h3 className="font-display text-lg font-bold text-foreground">{offer.name}</h3>
        <p className="text-sm text-muted-foreground mt-1">{offer.description}</p>

        <div className="flex items-center gap-3 mt-3">
          <span className="text-xl font-bold text-foreground">₹{offer.price}</span>
          {originalPrice > offer.price && (
            <>
              <span className="text-sm text-muted-foreground line-through">₹{originalPrice}</span>
              <span className="text-xs font-semibold text-primary bg-accent px-2 py-0.5 rounded">
                {Math.round(((originalPrice - offer.price) / originalPrice) * 100)}% Off
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
          <Clock className="w-3.5 h-3.5" />
          ~{totalDuration} min total
        </div>

        {/* Included Services */}
        <div className="mt-5">
          <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-3">
            <Tag className="w-4 h-4 text-primary" />
            Included Services
          </h4>
          <div className="space-y-2">
            {includedServices.map((s) => (
              <div key={s.id} className="flex items-center gap-3 bg-secondary rounded-xl p-3">
                <img src={getServiceImage(s.id, s.category)} alt={s.name} className="w-10 h-10 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{s.name}</p>
                  <p className="text-xs text-muted-foreground">{s.duration} min</p>
                </div>
                <Check className="w-4 h-4 text-primary flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => { handleToggle(); onClose(); }}
          className={`mt-5 w-full py-3 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
            inCart ? "bg-secondary text-foreground" : "gradient-primary text-primary-foreground"
          }`}
        >
          {inCart ? (
            <><Check className="w-4 h-4" /> Added to Cart</>
          ) : (
            <><Plus className="w-4 h-4" /> Add Offer to Cart — ₹{offer.price}</>
          )}
        </button>
      </div>
    </>
  );
};

const OfferDetailSheet = ({ offer, open, onOpenChange }: Props) => {
  const isMobile = useIsMobile();
  if (!offer) return null;

  if (!isMobile) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md p-0 overflow-hidden rounded-2xl">
          <button onClick={() => onOpenChange(false)} className="absolute right-3 top-3 z-10 w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background">
            <X className="w-4 h-4 text-foreground" />
          </button>
          <div className="max-h-[80vh] overflow-y-auto scrollbar-thin">
            <OfferDetailContent offer={offer} onClose={() => onOpenChange(false)} />
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-[85vh] rounded-t-3xl p-0 overflow-hidden">
        <div className="h-full overflow-y-auto scrollbar-thin">
          <OfferDetailContent offer={offer} onClose={() => onOpenChange(false)} />
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default OfferDetailSheet;
