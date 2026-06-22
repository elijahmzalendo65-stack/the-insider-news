import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/site-layout";

export const Route = createFileRoute("/trust")({
  head: () => ({
    meta: [
      { title: "Trust & Privacy — The Insider" },
      {
        name: "description",
        content:
          "How The Insider protects reader privacy and secures its newsroom platform — data practices, security controls and how to reach us.",
      },
      { property: "og:title", content: "Trust & Privacy — The Insider" },
      {
        property: "og:description",
        content:
          "How The Insider protects reader privacy and secures its newsroom platform.",
      },
    ],
  }),
  component: TrustPage,
});

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-border py-8">
      <h2 className="font-display text-2xl font-black text-foreground">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground">
        {children}
      </div>
    </section>
  );
}

function TrustPage() {
  return (
    <SiteLayout>
      <div className="mx-auto max-w-3xl px-4 py-12">
        <header className="border-b border-border pb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Trust Center
          </p>
          <h1 className="mt-2 font-display text-4xl font-black text-foreground sm:text-5xl">
            Trust &amp; Privacy
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            This page is maintained by the team behind <strong>The Insider</strong> to
            answer common security and privacy questions about how we run the site.
            It describes our current practices and the controls in place today.
          </p>
          <p className="mt-3 rounded-md bg-muted px-4 py-3 text-xs text-muted-foreground">
            Note: This page is informational and is not a certification or an
            independent audit. Security is a shared responsibility — we maintain
            platform and editorial controls, while our hosting and infrastructure
            providers maintain the underlying environment.
          </p>
        </header>

        <Section title="Readers stay anonymous">
          <p>
            The Insider is a public news site. Readers do not sign up, log in, or
            create accounts to read the news — there is no reader login or sign-up
            anywhere on the site. Because there are no reader accounts, we do not
            collect reader names, emails, or passwords.
          </p>
        </Section>

        <Section title="What we collect">
          <p>
            To understand which stories resonate, we record anonymous view counts
            for articles and pages. These records contain only the item viewed and a
            timestamp — they are not linked to any individual reader identity.
          </p>
        </Section>

        <Section title="Access &amp; authentication">
          <p>
            Editorial publishing is restricted to a single authenticated
            administrator. Administrative access requires email and password
            sign-in, and all create, edit, and delete actions on articles are
            enforced server-side by role-based access rules — never trusted from the
            browser alone.
          </p>
          <p>
            Uploaded media is stored in a private storage area, and only the
            administrator can upload, change, or remove it.
          </p>
        </Section>

        <Section title="Platform &amp; hosting">
          <p>
            The Insider is built and hosted on Lovable Cloud, which provides the
            managed database, authentication, file storage, and server runtime.
            Database access is protected with row-level security so that sensitive
            tables are not exposed through the public data interface. Connections to
            the site are served over encrypted HTTPS.
          </p>
        </Section>

        <Section title="Data retention &amp; deletion">
          <p>
            Published articles remain available until the administrator chooses to
            edit or remove them. Anonymous analytics are kept to measure readership
            trends over time. Because we do not maintain reader accounts, there is no
            personal reader data to export or delete.
          </p>
        </Section>

        <Section title="Reporting a security concern">
          <p>
            If you believe you have found a security or privacy issue, please reach
            out so we can investigate. We appreciate responsible disclosure and aim
            to respond promptly.
          </p>
          <p>
            You can return to the{" "}
            <Link to="/" className="font-semibold text-primary hover:underline">
              homepage
            </Link>{" "}
            at any time.
          </p>
        </Section>
      </div>
    </SiteLayout>
  );
}
