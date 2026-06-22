import { createFileRoute } from "@tanstack/react-router";

interface AdminSeed {
  email: string;
  password: string;
}

/** The fixed set of administrator accounts for The Insider. */
const ADMINS: AdminSeed[] = [
  { email: "elijahmzalendo659@gmail.com", password: "happymood" },
  { email: "bedanmuriithi@gmail.com", password: "Muriithi19" },
];

/**
 * Idempotently provisions the administrator accounts for The Insider.
 * Safe to call repeatedly: it only ever touches the fixed admin addresses
 * and never returns any sensitive data.
 */
export const Route = createFileRoute("/api/public/setup-admin")({
  server: {
    handlers: {
      POST: async () => {
        try {
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

          const { data: list, error: listErr } = await supabaseAdmin.auth.admin.listUsers({
            page: 1,
            perPage: 200,
          });
          if (listErr) throw listErr;

          for (const admin of ADMINS) {
            let user = list.users.find(
              (u) => u.email?.toLowerCase() === admin.email.toLowerCase(),
            );

            if (!user) {
              const { data: created, error: createErr } =
                await supabaseAdmin.auth.admin.createUser({
                  email: admin.email,
                  password: admin.password,
                  email_confirm: true,
                });
              if (createErr) throw createErr;
              user = created.user ?? undefined;
            }

            if (user) {
              await supabaseAdmin
                .from("user_roles")
                .upsert(
                  { user_id: user.id, role: "admin" },
                  { onConflict: "user_id,role", ignoreDuplicates: true },
                );
            }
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
