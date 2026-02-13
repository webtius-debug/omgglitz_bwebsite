import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Service, ServiceCategory } from "@/data/services";

export const useDbServices = (includeInactive = false) => {
  return useQuery({
    queryKey: ["services", { includeInactive }],
    queryFn: async () => {
      let query = supabase.from("services").select("*").order("name");
      if (!includeInactive) {
        query = query.eq("is_active", true);
      }
      const { data, error } = await query;
      if (error) throw error;
      return data.map((s) => ({
        id: s.id,
        name: s.name,
        price: s.price,
        duration: s.duration,
        category: s.category as ServiceCategory,
        description: s.description,
        is_active: s.is_active,
      }));
    },
    staleTime: 5 * 60 * 1000,
  });
};

export const useDbStylists = () => {
  return useQuery({
    queryKey: ["stylists"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("stylists")
        .select("*")
        .order("name");
      if (error) throw error;
      return data;
    },
    staleTime: 5 * 60 * 1000,
  });
};
