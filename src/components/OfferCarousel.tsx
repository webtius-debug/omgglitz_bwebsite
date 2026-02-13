import { useState, useRef, useCallback, useEffect } from "react";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { offers, Offer } from "@/data/offers";
import OfferDetailSheet from "./OfferDetailSheet";
import Autoplay from "embla-carousel-autoplay";

const OfferCarousel = () => {
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [api, setApi] = useState<CarouselApi>();

  const autoplayPlugin = useRef(
    Autoplay({ delay: 3500, stopOnInteraction: true })
  );

  // Resume auto-slide after 60s of inactivity
  useEffect(() => {
    if (!api) return;
    let resumeTimer: ReturnType<typeof setTimeout>;

    const handleInteraction = () => {
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        autoplayPlugin.current.play();
      }, 60000);
    };

    api.on("pointerDown", handleInteraction);
    api.on("pointerUp", handleInteraction);

    return () => {
      clearTimeout(resumeTimer);
      api.off("pointerDown", handleInteraction);
      api.off("pointerUp", handleInteraction);
    };
  }, [api]);

  return (
    <>
      <Carousel
        setApi={setApi}
        opts={{ align: "start", loop: true }}
        plugins={[autoplayPlugin.current]}
        className="w-full"
      >
        <CarouselContent className="-ml-3">
          {offers.map((offer) => (
            <CarouselItem key={offer.id} className="pl-3 basis-[85%] sm:basis-[60%] md:basis-[45%] lg:basis-[33%]">
              <button
                onClick={() => { setSelectedOffer(offer); setDetailOpen(true); }}
                className="w-full text-left focus:outline-none group"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-border">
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
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <OfferDetailSheet offer={selectedOffer} open={detailOpen} onOpenChange={setDetailOpen} />
    </>
  );
};

export default OfferCarousel;
