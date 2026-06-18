import { createFileRoute } from "@tanstack/react-router";

const ADMIN_EMAIL = "elijahmzalendo659@gmail.com";
const ADMIN_PASSWORD = "happymood";

/**
 * Idempotently provisions the single administrator account for The Insider.
 * Safe to call repeatedly: it only ever touches the one fixed admin address
 * and never returns any sensitive data.
 */
export const Route = createFileRoute("/api/public/setup-admin")({
  server: {
    handlers: {
      POST: async () => {
        try {
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

          // Find existing admin user (single fixed account).
          const { data: list, error: listErr } = await supabaseAdmin.auth.admin.listUsers({
            page: 1,
            perPage: 200,
          });
          if (listErr) throw listErr;

          let user = list.users.find(
            (u) => u.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase(),
          );

          if (!user) {
            const { data: created, error: createErr } =
              await supabaseAdmin.auth.admin.createUser({
                email: ADMIN_EMAIL,
                password: ADMIN_PASSWORD,
                email_confirm: true,
              });
            if (createErr) throw createErr;
            user = created.user ?? undefined;
          }

          if (user) {
            // Ensure the admin role exists (unique on user_id+role).
            await supabaseAdmin
              .from("user_roles")
              .upsert(
                { user_id: user.id, role: "admin" },
                { onConflict: "user_id,role", ignoreDuplicates: true },
              );
          }

          return new Response(JSON.stringify({ ok: true }), {
            headers: { "Content-Type": "application/json" },
          });
        } catch (err) {
          console.error("setup-admin error", err);
          return new Response(JSON.stringify({ ok: false }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }
      },
    },
  },
});
