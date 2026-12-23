import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";
import { Clock, Mail, Megaphone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the IndieShip team about launching your product, advertising or partnerships.",
  alternates: { canonical: "/contact" },
};

const info = [
  { icon: Mail, title: "Email", text: "hello@indieship.app" },
  { icon: Megaphone, title: "Advertising", text: "hello@indieship.app" },
  { icon: Clock, title: "Reply time", text: "Quick answers right away, a person within 2 working days" },
];

export default function ContactPage() {
  return (
    <SiteShell sidebars={false}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${SITE_URL}/contact`,
          name: "Contact IndieShip",
          description:
            "Questions about launching, Premium or advertising on IndieShip.",
          isPartOf: { "@id": `${SITE_URL}/#website` },
        }}
      />
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-[minmax(0,1fr)_260px]">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
            Contact us
          </h1>
          <p className="mb-6 mt-2 text-slate-500">
            Questions about launching, ads or anything else? Send us a note.
          </p>
          <ContactForm />
        </section>
        <aside className="space-y-3">
          {info.map((i) => (
            <div
              key={i.title}
              className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4"
            >
              <span className="badge-pop flex size-9 shrink-0 items-center justify-center rounded-xl bg-amber-300 text-slate-900">
                <i.icon className="size-4" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-900">
                  {i.title}
                </p>
                <p className="break-words text-sm text-slate-500">{i.text}</p>
              </div>
            </div>
          ))}
        </aside>
      </div>
    </SiteShell>
  );
}
