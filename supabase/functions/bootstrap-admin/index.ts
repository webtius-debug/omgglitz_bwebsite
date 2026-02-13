import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    const supabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    // Check if admin user already exists
    const { data: existingUsers } = await supabase.auth.admin.listUsers();
    const adminUser = existingUsers?.users?.find(
      (u) => u.email === "omgglitz@webtius.in"
    );

    if (adminUser) {
      // Ensure admin role exists
      const { data: existingRole } = await supabase
        .from("user_roles")
        .select()
        .eq("user_id", adminUser.id)
        .eq("role", "admin")
        .maybeSingle();

      if (!existingRole) {
        await supabase
          .from("user_roles")
          .insert({ user_id: adminUser.id, role: "admin" });
      }

      // Ensure profile exists
      const { data: existingProfile } = await supabase
        .from("profiles")
        .select()
        .eq("user_id", adminUser.id)
        .maybeSingle();

      if (!existingProfile) {
        await supabase.from("profiles").insert({
          user_id: adminUser.id,
          display_name: "OMGGlitz Admin",
        });
      }

      return new Response(
        JSON.stringify({ message: "Admin already exists", setup: true }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Create admin user
    const { data: newUser, error } = await supabase.auth.admin.createUser({
      email: "omgglitz@webtius.in",
      password: "omgglitz1234",
      email_confirm: true,
    });

    if (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // The trigger creates profile + 'user' role. Add 'admin' role.
    await supabase
      .from("user_roles")
      .insert({ user_id: newUser.user.id, role: "admin" });

    // Update profile name
    await supabase
      .from("profiles")
      .update({ display_name: "OMGGlitz Admin" })
      .eq("user_id", newUser.user.id);

    return new Response(
      JSON.stringify({ message: "Admin created successfully", setup: true }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
