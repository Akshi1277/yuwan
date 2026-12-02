import { EmailText } from "@/components/EmailText";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, Phone, UserRound } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { products, quoteLink, site, tel, waLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name} on WhatsApp, phone or email for product enquiries and quotations.`,
};

export default function ContactPage() {
  const rows = [
    { icon: Phone, label: "Phone", value: site.phones[0], href: tel(site.phones[0]) },
    { icon: Phone, label: "Phone", value: site.phones[1], href: tel(site.phones[1]) },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  ];

  return (
    <>
      <PageHeader title="Get in touch">
        Share the product, quantity and destination port, and we&apos;ll send specifications and a quotation.
      </PageHeader>

      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="min-w-0">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-[1.75rem] bg-navy-950 p-6 text-paper transition hover:bg-navy-900 sm:gap-6 sm:p-10"
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[#25d366] sm:size-16 text-white">
                <WhatsAppIcon className="size-8" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-2xl sm:text-3xl">Chat on WhatsApp</span>
                <span className="mt-1 block text-paper/70">The quickest way to reach us for enquiries and quotations.</span>
              </span>
              <ArrowRight className="size-6 shrink-0 text-gold-400 transition-transform group-hover:translate-x-1" />
            </a>

            <ul className="mt-6 divide-y divide-line overflow-hidden rounded-[1.75rem] border border-line bg-white">
              {rows.map(({ icon: Icon, label, value, href }) => (
                <li key={value}>
                  <a href={href} className="flex items-center gap-5 p-6 transition hover:bg-cream sm:px-8">
                    <Icon className="size-5 shrink-0 text-gold-500" />
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold tracking-[0.14em] text-muted uppercase">{label}</span>
                      <span className="block text-lg font-medium [overflow-wrap:anywhere] tabular-nums">{value.includes("@") ? <EmailText email={value} /> : value}</span>
                    </span>
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-5 p-6 sm:px-8">
                <UserRound className="size-5 shrink-0 text-gold-500" />
                <span>
                  <span className="block text-xs font-semibold tracking-[0.14em] text-muted uppercase">{site.founder.role}</span>
                  <span className="block text-lg font-medium">{site.founder.name}</span>
                </span>
              </li>
            </ul>
          </div>

          <div className="min-w-0">
            <h2 className="text-3xl">Request a quote</h2>
            <p className="mt-3 text-muted">Pick a product to open WhatsApp with your enquiry ready to send.</p>
            <ul className="mt-8 space-y-3">
              {products.map((p) => (
                <li key={p.slug}>
                  <a
                    href={quoteLink(p.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-white px-6 py-5 transition hover:border-gold-500"
                  >
                    <span>
                      <span className="block font-display text-xl">{p.name}</span>
                      <span className="text-sm text-muted">{p.short}</span>
                    </span>
                    <WhatsAppIcon className="size-5 shrink-0 text-navy-700 group-hover:text-[#1da851]" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={quoteLink("your products")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-dashed border-line px-6 py-5 transition hover:border-gold-500"
                >
                  <span>
                    <span className="block font-display text-xl">Something else</span>
                    <span className="text-sm text-muted">Textiles, industrial, food, chemicals and more</span>
                  </span>
                  <WhatsAppIcon className="size-5 shrink-0 text-navy-700 group-hover:text-[#1da851]" />
                </a>
              </li>
            </ul>
            <p className="mt-8 text-sm text-muted">
              Browse the full range on our{" "}
              <Link href="/products" className="font-semibold text-navy-900 underline decoration-gold-500">
                products page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
