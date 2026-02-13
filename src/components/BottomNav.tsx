import { Home, Sparkles, ShoppingBag, CalendarDays } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";

const tabs = [
  { to: "/", icon: Home, label: "Home" },
  { to: "/services", icon: Sparkles, label: "Services" },
  { to: "/cart", icon: ShoppingBag, label: "Cart" },
  { to: "/bookings", icon: CalendarDays, label: "Bookings" },
];

const BottomNav = () => {
  const { itemCount } = useCart();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border shadow-lg md:hidden">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
        {tabs.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 text-xs font-medium transition-colors relative ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`
            }
          >
            <div className="relative">
              <Icon className="w-5 h-5" />
              {label === "Cart" && itemCount > 0 && (
                <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full gradient-primary text-primary-foreground text-[10px] flex items-center justify-center font-bold">
                  {itemCount}
                </span>
              )}
            </div>
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
