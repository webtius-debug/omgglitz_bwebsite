import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Check, Calendar, Clock, User, MapPin, Phone, MessageCircle, AlertTriangle } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { timeSlots } from "@/data/services";
import { STORE_INFO } from "@/data/storeInfo";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const steps = [
  { id: 1, label: "Date & Time", icon: Calendar },
  { id: 2, label: "Your Details", icon: User },
  { id: 3, label: "Confirm", icon: MessageCircle },
];

interface ContactDetails {
  name: string;
  phone: string;
  location: string;
}

const Booking = () => {
  const [step, setStep] = useState(1);
  const [date, setDate] = useState<string | null>(null);
  const [timeSlot, setTimeSlot] = useState<string | null>(null);
  const [contact, setContact] = useState<ContactDetails>({ name: "", phone: "", location: "" });
  const { items, totalPrice, totalDuration, clearCart } = useCart();
  const navigate = useNavigate();

  const today = new Date();
  const dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    return d;
  });

  const formatDay = (d: Date) => d.toLocaleDateString("en-IN", { weekday: "short" });
  const formatDate = (d: Date) => d.getDate().toString();
  const formatMonth = (d: Date) => d.toLocaleDateString("en-IN", { month: "short" });
  const toISO = (d: Date) => d.toISOString().split("T")[0];

  const buildWhatsAppMessage = () => {
    const line = "--------------------";
    const serviceLines = items.map((i) => `  - ${i.name}\n    Rs.${i.price} | ${i.duration} min`).join("\n\n");

    let msg = `*OMGGlitz Home Service Booking*\n${line}\n\n`;
    msg += `*Services:*\n${serviceLines}\n\n`;
    msg += `${line}\n`;
    msg += `*Date:* ${date}\n`;
    msg += `*Time:* ${timeSlot}\n`;
    msg += `*Total Duration:* ${totalDuration} min\n\n`;
    msg += `*Total:* Rs.${totalPrice}\n\n`;
    msg += `${line}\n`;
    msg += `*Name:* ${contact.name}\n`;
    msg += `*Phone:* ${contact.phone}\n`;
    msg += `*Location:* ${contact.location}\n`;
    msg += `${line}\n\n`;
    msg += `_Sent from omgglitz.in_`;

    return msg;
  };

  const handleConfirm = () => {
    if (!date || !timeSlot || !contact.name || !contact.phone || !contact.location) return;

    const message = encodeURIComponent(buildWhatsAppMessage());
    const url = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${message}`;

    const booking = {
      id: Date.now().toString(),
      services: items.map((i) => ({ name: i.name, price: i.price, duration: i.duration })),
      date, timeSlot, totalPrice, totalDuration,
      contact,
      createdAt: new Date().toISOString(), status: "sent",
    };
    const existing = JSON.parse(localStorage.getItem("omg_bookings") || "[]");
    localStorage.setItem("omg_bookings", JSON.stringify([booking, ...existing]));

    toast.success("Redirecting to WhatsApp! 🎉");
    clearCart();
    window.open(url, "_blank");
    navigate("/bookings");
  };

  const isContactValid = contact.name.trim().length > 0 && contact.phone.trim().length >= 10 && contact.location.trim().length > 0;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4 px-4">
        <p className="text-muted-foreground">No services selected</p>
        <button onClick={() => navigate("/services")} className="gradient-primary text-primary-foreground px-6 py-2.5 rounded-xl text-sm font-semibold">
          Browse Services
        </button>
      </div>
    );
  }

  return (
    <div className="safe-bottom min-h-screen bg-background overflow-x-hidden">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="flex items-center gap-3 px-4 py-3 max-w-4xl mx-auto">
          <button onClick={() => (step > 1 ? setStep(step - 1) : navigate("/cart"))} className="p-2 -ml-2 hover:bg-muted rounded-xl">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="font-display text-lg md:text-xl font-semibold text-foreground">Book Appointment</h1>
        </div>
      </div>

      {/* Steps */}
      <div className="flex items-center justify-center gap-3 px-4 py-5 max-w-xl mx-auto">
        {steps.map((s, i) => (
          <div key={s.id} className="flex items-center gap-2">
            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
              step >= s.id ? "gradient-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
            }`}>
              {step > s.id ? <Check className="w-4 h-4" /> : s.id}
            </div>
            <span className={`text-sm font-medium hidden sm:inline ${step >= s.id ? "text-foreground" : "text-muted-foreground"}`}>
              {s.label}
            </span>
            {i < steps.length - 1 && (
              <div className={`w-12 h-0.5 ${step > s.id ? "bg-primary" : "bg-border"}`} />
            )}
          </div>
        ))}
      </div>

      <div className="px-4 md:px-8 max-w-4xl mx-auto pb-8">
        <AnimatePresence mode="wait">
          {/* Step 1 */}
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="max-w-2xl mx-auto">
              <h3 className="font-display text-lg font-semibold mb-5 text-foreground">Pick Date & Time</h3>
              <div className="grid grid-cols-7 gap-2 mb-6">
                {dates.map((d) => (
                  <button key={toISO(d)} onClick={() => setDate(toISO(d))}
                    className={`py-3 rounded-2xl flex flex-col items-center gap-0.5 transition-all ${
                      date === toISO(d) ? "gradient-primary text-primary-foreground" : "bg-secondary text-foreground hover:bg-muted"
                    }`}>
                    <span className="text-[10px] uppercase font-medium opacity-80">{formatDay(d)}</span>
                    <span className="text-lg font-bold">{formatDate(d)}</span>
                    <span className="text-[10px] opacity-80">{formatMonth(d)}</span>
                  </button>
                ))}
              </div>
              {date && (
                <div>
                  <p className="text-sm font-medium text-foreground mb-3">Available Slots</p>
                  <div className="grid grid-cols-4 gap-2">
                    {timeSlots.filter((slot) => {
                      if (date !== toISO(today)) return true;
                      const now = new Date();
                      const roundedHour = now.getMinutes() > 0 ? now.getHours() + 2 : now.getHours() + 1;
                      const [time, period] = slot.split(" ");
                      const [h, m] = time.split(":").map(Number);
                      let slotHour24 = period === "PM" && h !== 12 ? h + 12 : period === "AM" && h === 12 ? 0 : h;
                      const slotMinutes = slotHour24 * 60 + m;
                      const cutoffMinutes = roundedHour * 60;
                      return slotMinutes >= cutoffMinutes;
                    }).map((slot) => (
                      <button key={slot} onClick={() => { setTimeSlot(slot); setStep(2); }}
                        className={`py-2.5 rounded-xl text-xs font-medium transition-all ${
                          timeSlot === slot ? "gradient-primary text-primary-foreground" : "bg-secondary text-foreground hover:bg-muted"
                        }`}>
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="max-w-md mx-auto">
              <h3 className="font-display text-lg font-semibold mb-5 text-foreground">Your Details</h3>
              <div className="bg-card rounded-2xl border border-border p-5 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="flex items-center gap-2 text-foreground">
                    <User className="w-4 h-4 text-primary" /> Full Name
                  </Label>
                  <Input id="name" placeholder="Enter your name" value={contact.name}
                    onChange={(e) => setContact({ ...contact, name: e.target.value })} maxLength={100} className="rounded-xl" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="flex items-center gap-2 text-foreground">
                    <Phone className="w-4 h-4 text-primary" /> Phone Number
                  </Label>
                  <Input id="phone" type="tel" placeholder="10-digit mobile number" value={contact.phone}
                    onChange={(e) => setContact({ ...contact, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })} className="rounded-xl" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location" className="flex items-center gap-2 text-foreground">
                    <MapPin className="w-4 h-4 text-primary" /> Your Address
                  </Label>
                  <Input id="location" placeholder="Full address with area & landmark" value={contact.location}
                    onChange={(e) => setContact({ ...contact, location: e.target.value })} maxLength={200} className="rounded-xl" />
                </div>
              </div>

              {/* Delivery charge info note */}
              <div className="mt-4 bg-accent/50 border border-border rounded-xl p-4">
                <p className="text-xs font-semibold text-foreground flex items-center gap-1.5 mb-1">
                  <AlertTriangle className="w-3.5 h-3.5 text-primary" /> Important: Delivery Charge
                </p>
                <ul className="text-xs text-muted-foreground leading-relaxed space-y-0.5 list-disc pl-4">
                  <li>Within 5 km — <strong>Free</strong></li>
                  <li>5–10 km — ₹100 extra</li>
                  <li>10–15 km — ₹200 extra</li>
                  <li>Every additional 5 km — +₹100</li>
                </ul>
                <p className="text-[11px] text-muted-foreground mt-2 italic">
                  Delivery charges will be confirmed by the team on WhatsApp based on your location.
                </p>
              </div>

              <button onClick={() => isContactValid && setStep(3)} disabled={!isContactValid}
                className="mt-5 w-full gradient-primary text-primary-foreground py-3.5 rounded-2xl font-semibold text-center shadow-lg disabled:opacity-50 transition-opacity">
                Review Booking
              </button>
            </motion.div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="max-w-2xl mx-auto">
              <h3 className="font-display text-lg font-semibold mb-5 text-foreground">Confirm & Book via WhatsApp</h3>
              <div className="md:grid md:grid-cols-2 md:gap-6">
                <div className="bg-card rounded-2xl border border-border p-5 space-y-3">
                  <h4 className="font-semibold text-sm text-foreground mb-3">Appointment Details</h4>
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-foreground">{date}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Clock className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-foreground">{timeSlot} · {totalDuration} min</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <User className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-foreground">{contact.name}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-foreground">{contact.phone}</span>
                  </div>
                  <div className="flex items-start gap-3 text-sm">
                    <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{contact.location}</span>
                  </div>
                </div>
                <div className="mt-4 md:mt-0">
                  <div className="bg-card rounded-2xl border border-border p-5">
                    <h4 className="font-semibold text-sm text-foreground mb-3">Services</h4>
                    <div className="space-y-2">
                      {items.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm py-1">
                          <span className="text-muted-foreground">{item.name}</span>
                          <span className="font-medium text-foreground">₹{item.price}</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-border pt-3 mt-3">
                      <div className="flex justify-between">
                        <span className="font-semibold text-foreground">Total</span>
                        <span className="font-bold text-lg text-foreground">₹{totalPrice}</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground mt-1 italic">
                        * Delivery charges (if any) will be confirmed on WhatsApp
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <button onClick={handleConfirm}
                className="mt-6 w-full gradient-primary text-primary-foreground py-3.5 rounded-2xl font-semibold text-center shadow-lg active:scale-[0.98] transition-transform flex items-center justify-center gap-2">
                <MessageCircle className="w-5 h-5" />
                Book via WhatsApp · ₹{totalPrice}
              </button>
              <p className="text-xs text-muted-foreground text-center mt-3">
                You'll be redirected to WhatsApp to confirm your booking
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Booking;
