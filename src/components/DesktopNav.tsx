import { NavLink } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";

const DesktopNav = () => {
  const { itemCount } = useCart();
  const links = [
    { to: "/", label: "Home" },
    { to: "/services", label: "Services" },
    { to: "/bookings", label: "My Bookings" },
  ];

  return (
    <header className="hidden md:flex items-center justify-between px-8 h-16 bg-card border-b border-border sticky top-0 z-50">
      <NavLink to="/" className="flex items-center gap-2 font-display text-2xl font-bold text-gradient">
        <img src="/logo.jpeg" alt="OMGGlitz Logo" className="w-9 h-9 rounded-full object-cover border-2 border-primary/30" />
        OMGGlitz
      </NavLink>
      <nav className="flex items-center gap-6">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `text-sm font-medium transition-colors hover:text-primary ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`
            }
          >
            {label}
          </NavLink>
        ))}
        <NavLink to="/cart" className="relative p-2 hover:text-primary text-muted-foreground transition-colors">
          <ShoppingBag className="w-5 h-5" />
          {itemCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full gradient-primary text-primary-foreground text-[10px] flex items-center justify-center font-bold">
              {itemCount}
            </span>
          )}
        </NavLink>
      </nav>
    </header>
  );
};

export default DesktopNav;
