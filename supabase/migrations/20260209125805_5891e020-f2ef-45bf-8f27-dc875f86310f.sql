
-- Create roles enum
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

-- User roles table (must exist before has_role function)
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  UNIQUE (user_id, role)
);
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Security definer function for role check (must exist before any policy that uses it)
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role
  )
$$;

CREATE POLICY "Users can view own roles" ON public.user_roles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Admins can manage roles" ON public.user_roles FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  display_name TEXT,
  avatar_url TEXT,
  phone TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Admins can view all profiles" ON public.profiles FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

-- Services table
CREATE TABLE public.services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  price INTEGER NOT NULL,
  duration INTEGER NOT NULL,
  category TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active services" ON public.services FOR SELECT USING (is_active = true OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can insert services" ON public.services FOR INSERT WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update services" ON public.services FOR UPDATE USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete services" ON public.services FOR DELETE USING (public.has_role(auth.uid(), 'admin'));

-- Stylists table
CREATE TABLE public.stylists (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  speciality TEXT NOT NULL,
  rating NUMERIC(2,1) NOT NULL DEFAULT 5.0,
  phone TEXT,
  email TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.stylists ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active stylists" ON public.stylists FOR SELECT USING (is_active = true OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can insert stylists" ON public.stylists FOR INSERT WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update stylists" ON public.stylists FOR UPDATE USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete stylists" ON public.stylists FOR DELETE USING (public.has_role(auth.uid(), 'admin'));

-- Bookings table
CREATE TABLE public.bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  stylist_id UUID REFERENCES public.stylists(id),
  booking_date DATE NOT NULL,
  time_slot TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'confirmed',
  total_price INTEGER NOT NULL DEFAULT 0,
  total_duration INTEGER NOT NULL DEFAULT 0,
  client_name TEXT,
  client_phone TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own bookings" ON public.bookings FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create own bookings" ON public.bookings FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own bookings" ON public.bookings FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Admins can view all bookings" ON public.bookings FOR SELECT USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update all bookings" ON public.bookings FOR UPDATE USING (public.has_role(auth.uid(), 'admin'));

-- Booking services junction table
CREATE TABLE public.booking_services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE NOT NULL,
  service_id UUID REFERENCES public.services(id) NOT NULL,
  service_name TEXT NOT NULL,
  service_price INTEGER NOT NULL,
  service_duration INTEGER NOT NULL
);
ALTER TABLE public.booking_services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own booking services" ON public.booking_services FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.bookings WHERE id = booking_id AND user_id = auth.uid())
);
CREATE POLICY "Users can create booking services" ON public.booking_services FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.bookings WHERE id = booking_id AND user_id = auth.uid())
);
CREATE POLICY "Admins can view all booking services" ON public.booking_services FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, display_name, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', 'User'),
    COALESCE(NEW.raw_user_meta_data->>'avatar_url', NEW.raw_user_meta_data->>'picture', NULL)
  );
  INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'user');
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- Updated_at trigger function
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_services_updated_at BEFORE UPDATE ON public.services FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_stylists_updated_at BEFORE UPDATE ON public.stylists FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_bookings_updated_at BEFORE UPDATE ON public.bookings FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Seed services
INSERT INTO public.services (name, price, duration, category, description) VALUES
('Threading', 30, 10, 'threading', 'Professional eyebrow threading for perfect shape'),
('Upper Lip Threading', 30, 5, 'threading', 'Quick and clean upper lip threading'),
('Chin Threading', 30, 5, 'threading', 'Precise chin hair removal'),
('Forehead Threading', 30, 5, 'threading', 'Smooth forehead threading'),
('Chin Wax', 50, 10, 'waxing-honey', 'Gentle chin waxing with premium honey wax'),
('Forehead Wax', 50, 10, 'waxing-honey', 'Smooth forehead waxing'),
('Upper Lip Wax', 50, 5, 'waxing-honey', 'Quick upper lip waxing'),
('Lower Lip Wax', 50, 5, 'waxing-honey', 'Gentle lower lip waxing'),
('Sidelock Wax', 99, 10, 'waxing-honey', 'Clean sidelock waxing'),
('Neck Wax', 189, 15, 'waxing-honey', 'Professional neck waxing'),
('Full Face Wax', 399, 30, 'waxing-honey', 'Complete face waxing for silky smooth skin'),
('Full Hand Wax (Honey)', 259, 25, 'waxing-honey', 'Full arm waxing with honey wax'),
('Full Leg Wax (Honey)', 299, 30, 'waxing-honey', 'Full leg waxing with honey wax'),
('Half Leg Wax (Honey)', 219, 20, 'waxing-honey', 'Half leg waxing with honey wax'),
('Underarms Wax (Honey)', 49, 10, 'waxing-honey', 'Quick underarm waxing'),
('Full Body Wax (Honey)', 999, 90, 'waxing-honey', 'Complete body waxing with premium honey wax'),
('Full Hand Wax (Rica)', 415, 25, 'waxing-rica', 'Full arm waxing with premium Rica wax'),
('Full Leg Wax (Rica)', 489, 30, 'waxing-rica', 'Full leg waxing with Rica wax'),
('Half Leg Wax (Rica)', 319, 20, 'waxing-rica', 'Half leg waxing with Rica wax'),
('Underarms (Rica)', 99, 10, 'waxing-rica', 'Underarm waxing with Rica'),
('Full Body Wax (Rica)', 1599, 120, 'waxing-rica', 'Complete body waxing with premium Rica wax'),
('Full Hand Wax (Roll-on)', 499, 25, 'waxing-rollon', 'Full arm waxing with roll-on wax'),
('Full Leg Wax (Roll-on)', 505, 30, 'waxing-rollon', 'Full leg waxing with roll-on wax'),
('Half Leg Wax (Roll-on)', 415, 20, 'waxing-rollon', 'Half leg waxing with roll-on wax'),
('Underarms (Roll-on)', 99, 10, 'waxing-rollon', 'Underarm waxing with roll-on'),
('Full Body Wax (Roll-on)', 1496, 120, 'waxing-rollon', 'Complete body waxing with roll-on wax'),
('Bikini Wax (Honey)', 999, 30, 'waxing-bikini', 'Bikini waxing with honey wax'),
('Bikini Wax (Rica)', 1299, 30, 'waxing-bikini', 'Bikini waxing with premium Rica wax'),
('Face Bleach', 119, 20, 'bleach-detan', 'Brightening face bleach'),
('Detan', 219, 25, 'bleach-detan', 'Professional de-tan treatment'),
('Korean Cleanup', 649, 45, 'cleanup', 'Korean-style deep cleansing cleanup'),
('Fruit Cleanup', 579, 40, 'cleanup', 'Refreshing fruit-based cleanup'),
('Detan Cleanup', 579, 40, 'cleanup', 'Detan cleanup for radiant skin'),
('O3+ Detan Cleanup', 719, 45, 'cleanup', 'Premium O3+ de-tan cleanup'),
('Korean HydraGlow Facial', 2389, 90, 'facial', 'Luxurious 9-step Korean facial for glowing skin'),
('Insta Collagen Boost HydraGlow', 1899, 75, 'facial', 'Collagen-boosting hydra glow facial'),
('Hydration Boost HydraGlow', 1899, 75, 'facial', 'Deep hydration boost facial'),
('O3+ Shine & Glow Facial', 1249, 60, 'facial', 'O3+ professional shine and glow facial'),
('Vitamin C Brightening Facial', 699, 50, 'facial', 'Brightening facial with Vitamin C'),
('Skin Tightening Facial', 699, 50, 'facial', 'Firming and skin tightening facial'),
('Golden Glow Facial', 1100, 60, 'facial', 'Premium gold-infused glow facial'),
('Detan Facial', 699, 50, 'facial', 'Deep detan facial treatment'),
('Korean Mani-Pedi', 899, 60, 'mani-pedi', 'Korean-style premium manicure & pedicure'),
('Classic Mani-Pedi', 597, 50, 'mani-pedi', 'Classic manicure & pedicure combo'),
('O3+ Mani-Pedi', 1129, 70, 'mani-pedi', 'Premium O3+ manicure & pedicure'),
('Ice Cream Mani-Pedi', 799, 55, 'mani-pedi', 'Fun ice cream-themed mani-pedi');

-- Seed stylists
INSERT INTO public.stylists (name, speciality, rating, phone, email) VALUES
('Priya Sharma', 'Hair & Makeup', 4.9, '+91 98765 43210', 'priya.sharma@omgglitz.com'),
('Ananya Reddy', 'Skin & Facial', 4.8, '+91 98765 43211', 'ananya.reddy@omgglitz.com'),
('Meera Nair', 'Waxing & Threading', 4.7, '+91 98765 43212', 'meera.nair@omgglitz.com'),
('Kavya Patel', 'Nails & Spa', 4.9, '+91 98765 43213', 'kavya.patel@omgglitz.com');
