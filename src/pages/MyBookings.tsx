import { useState, useEffect } from "react";
import { CalendarDays, Clock, MapPin, User, Phone, ChevronRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useIsMobile } from "@/hooks/use-mobile";

interface LocalBooking {
  id: string;
  services: { name: string; price: number; duration: number }[];
  date: string;
  timeSlot: string;
  totalPrice: number;
  totalDuration: number;
  contact: { name: string; phone: string; location: string };
  createdAt: string;
  status: string;
}

const MyBookings = () => {
  const [bookings, setBookings] = useState<LocalBooking[]>([]);
  const [selected, setSelected] = useState<LocalBooking | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("omg_bookings") || "[]");
    setBookings(saved);
  }, []);

  const displayed = bookings;

  const handleView = (b: LocalBooking) => {
    setSelected(b);
    setDetailOpen(true);
  };

  const DetailContent = ({ booking }: { booking: LocalBooking }) => (
    <div className="space-y-4">
      <div className="bg-secondary/50 rounded-xl p-4">
        <h4 className="text-xs font-medium text-muted-foreground uppercase mb-2">Services</h4>
        <div className="space-y-2">
          {booking.services.map((s, i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">{s.name}</span>
              </div>
              <span className="text-sm text-muted-foreground">₹{s.price}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-secondary/50 rounded-xl p-3">
          <div className="flex items-center gap-2 mb-1">
            <CalendarDays className="w-4 h-4 text-primary" />
            <span className="text-xs text-muted-foreground">Date</span>
          </div>
          <span className="text-sm font-medium text-foreground">{booking.date}</span>
        </div>
        <div className="bg-secondary/50 rounded-xl p-3">
          <div className="flex items-center gap-2 mb-1">
            <Clock className="w-4 h-4 text-primary" />
            <span className="text-xs text-muted-foreground">Time</span>
          </div>
          <span className="text-sm font-medium text-foreground">{booking.timeSlot}</span>
        </div>
      </div>
      <div className="bg-secondary/50 rounded-xl p-4 space-y-2">
        <div className="flex items-center gap-2 text-sm">
          <User className="w-4 h-4 text-primary" />
          <span className="text-foreground">{booking.contact.name}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Phone className="w-4 h-4 text-primary" />
          <span className="text-foreground">{booking.contact.phone}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="w-4 h-4 text-primary" />
          <span className="text-foreground">{booking.contact.location}</span>
        </div>
      </div>
      <div className="border-t border-border pt-4 flex justify-between items-center">
        <span className="text-muted-foreground">Total Amount</span>
        <span className="text-xl font-bold text-foreground">₹{booking.totalPrice}</span>
      </div>
    </div>
  );

  return (
    <div className="safe-bottom min-h-screen bg-background overflow-x-hidden">
      <div className="px-4 md:px-8 py-5 max-w-4xl mx-auto">
        <h1 className="font-display text-xl md:text-2xl font-semibold text-foreground">Bookings</h1>
      </div>
      <div className="px-4 md:px-8 max-w-4xl mx-auto pb-8">
        {displayed.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 mx-auto rounded-full bg-secondary flex items-center justify-center mb-4">
              <CalendarDays className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">No bookings yet</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {displayed.map((b, i) => (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => handleView(b)}
                className="bg-card rounded-2xl border border-border p-4 shadow-sm hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    {b.services.slice(0, 2).map((s, j) => (
                      <p key={j} className="font-semibold text-sm text-foreground truncate">{s.name}</p>
                    ))}
                    {b.services.length > 2 && (
                      <p className="text-xs text-muted-foreground">+{b.services.length - 2} more</p>
                    )}
                  </div>
                  <span className="ml-2 px-2 py-1 rounded-full text-[10px] font-semibold uppercase flex-shrink-0 bg-green-100 text-green-700">
                    sent
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mt-3">
                  <span className="flex items-center gap-1"><CalendarDays className="w-3 h-3" /> {b.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {b.timeSlot}</span>
                </div>
                <div className="mt-3 pt-3 border-t border-border flex justify-between items-center">
                  <span className="text-base font-bold text-foreground">₹{b.totalPrice}</span>
                  <span className="flex items-center gap-1 text-xs text-primary font-medium group-hover:gap-2 transition-all">
                    View Details <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
      {isMobile ? (
        <Sheet open={detailOpen} onOpenChange={setDetailOpen}>
          <SheetContent side="bottom" className="rounded-t-3xl max-h-[85vh] overflow-y-auto">
            <SheetHeader className="pb-4">
              <SheetTitle className="font-display text-lg">Booking Details</SheetTitle>
            </SheetHeader>
            {selected && <DetailContent booking={selected} />}
          </SheetContent>
        </Sheet>
      ) : (
        <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
          <DialogContent className="max-w-md rounded-2xl">
            <DialogHeader>
              <DialogTitle className="font-display text-lg">Booking Details</DialogTitle>
            </DialogHeader>
            {selected && <DetailContent booking={selected} />}
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default MyBookings;
