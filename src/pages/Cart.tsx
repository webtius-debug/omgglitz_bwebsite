import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Trash2, Clock, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { motion, AnimatePresence } from "framer-motion";

const Cart = () => {
  const { items, removeItem, totalPrice, totalDuration, itemCount } = useCart();
  const navigate = useNavigate();

  return (
    <div className="safe-bottom min-h-screen bg-background overflow-x-hidden">
      <div className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="flex items-center gap-3 px-4 py-3 max-w-4xl mx-auto">
          <Link to="/services" className="p-2 -ml-2 hover:bg-muted rounded-xl md:hidden">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </Link>
          <h1 className="font-display text-lg md:text-xl font-semibold text-foreground">Your Cart</h1>
          {itemCount > 0 && (
            <span className="ml-auto text-sm text-muted-foreground">{itemCount} item{itemCount > 1 ? 's' : ''}</span>
          )}
        </div>
      </div>

      {itemCount === 0 ? (
        <div className="flex flex-col items-center justify-center h-[60vh] gap-4 px-4">
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-secondary flex items-center justify-center">
            <ShoppingBag className="w-8 h-8 md:w-10 md:h-10 text-muted-foreground" />
          </div>
          <div className="text-center">
            <p className="text-foreground font-medium">Your cart is empty</p>
            <p className="text-muted-foreground text-sm mt-1">Add services to get started</p>
          </div>
          <Link to="/services" className="gradient-primary text-primary-foreground px-6 py-2.5 rounded-xl text-sm font-semibold">
            Browse Services
          </Link>
        </div>
      ) : (
        <div className="px-4 md:px-8 py-6 max-w-4xl mx-auto">
          <div className="md:grid md:grid-cols-3 md:gap-8">
            <div className="md:col-span-2">
              <h2 className="font-display text-base font-semibold text-foreground mb-4 hidden md:block">Selected Services</h2>
              <div className="bg-card rounded-2xl border border-border overflow-hidden">
                <AnimatePresence>
                  {items.map((item, index) => (
                    <motion.div
                      key={item.id}
                      layout
                      exit={{ opacity: 0, x: -50 }}
                      className={`flex items-center justify-between gap-4 p-4 ${index < items.length - 1 ? 'border-b border-border' : ''}`}
                    >
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm md:text-base text-foreground">{item.name}</h4>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-sm font-bold text-foreground">₹{item.price}</span>
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" /> {item.duration} min
                          </span>
                        </div>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="p-2 text-destructive hover:bg-destructive/10 rounded-xl transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-6 md:mt-0">
              <h2 className="font-display text-base font-semibold text-foreground mb-4 hidden md:block">Order Summary</h2>
              <div className="bg-card rounded-2xl border border-border p-5 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Services ({itemCount})</span>
                  <span className="font-medium text-foreground">₹{totalPrice}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Duration</span>
                  <span className="font-medium text-foreground">{totalDuration} min</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="font-bold text-xl text-foreground">₹{totalPrice}</span>
                </div>
              </div>
              <button
                onClick={() => navigate("/booking")}
                className="mt-4 w-full gradient-primary text-primary-foreground py-3.5 rounded-2xl font-semibold text-center flex items-center justify-center gap-2 shadow-lg"
              >
                Continue to Book <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
