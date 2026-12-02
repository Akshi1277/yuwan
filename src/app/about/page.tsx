import { EmailText } from "@/components/EmailText";
import type { Metadata } from "next";
import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { ContactBand } from "@/components/ContactBand";
import { PageHeader } from "@/components/PageHeader";
import { about, reasons, site, tel, values } from "@/data/site";

export const metadata: Metadata = {
  title: "About us",
  description: "Yuwan International is a global trade and import–export company connecting Indian suppliers with buyers worldwide.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader title="Bridging markets, building opportunities">
        Your global trade partner for a stronger tomorrow.
      </PageHeader>

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-3xl sm:text-4xl">About Yuwan International</h2>
            {about.map((t) => (
              <p key={t} className="mt-5 text-lg leading-relaxed text-muted">
                {t}
              </p>
            ))}
            <ul className="mt-10 grid gap-x-6 gap-y-5 sm:grid-cols-2">
              {values.map(({ icon: Icon, title }) => (
                <li key={title} className="flex items-center gap-3 font-medium">
                  <Icon className="size-5 shrink-0 text-gold-500" strokeWidth={1.7} /> {title}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
            <Image src="/images/spices.jpg" alt="Whole Indian spices: cinnamon, star anise, cardamom and chillies" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl sm:text-4xl">Why choose Yuwan</h2>
          <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
            {reasons.map(({ icon: Icon, title, text }) => (
              <li key={title} className="border-t border-gold-500/50 pt-6">
                <Icon className="size-7 text-gold-500" strokeWidth={1.5} />
                <p className="mt-5 font-display text-xl">{title}</p>
                <p className="mt-2 text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-10 rounded-[1.75rem] bg-navy-950 p-8 text-paper sm:p-12 lg:grid-cols-[auto_1fr_auto] lg:gap-14">
            <Image src="/logo-mark.png" alt="" width={87} height={116} className="h-28 w-auto" />
            <div>
              <p className="font-display text-3xl">{site.founder.name}</p>
              <p className="mt-1 text-sm font-semibold tracking-[0.2em] text-gold-400 uppercase">{site.founder.role}</p>
              <p className="mt-4 max-w-lg text-paper/75">
                Speak directly with our founder about your sourcing requirements, volumes and delivery timelines.
              </p>
            </div>
            <ul className="space-y-3 text-sm">
              {site.phones.map((p) => (
                <li key={p}>
                  <a href={tel(p)} className="inline-flex items-center gap-2.5 tabular-nums hover:text-gold-300">
                    <Phone className="size-4 text-gold-400" /> {p}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 break-words hover:text-gold-300">
                  <Mail className="size-4 shrink-0 text-gold-400" /> <EmailText email={site.email} />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
