import { EmailText } from "@/components/EmailText";
import { Mail, Phone } from "lucide-react";
import { site, tel, waLink } from "@/data/site";
import { Button } from "./Button";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function ContactBand({ title = "Looking for a reliable Indian supplier?" }: { title?: string }) {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-paper">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, #e6cf8f 1px, transparent 0)",
          backgroundSize: "22px 22px",
        }}
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="text-4xl leading-tight sm:text-5xl">{title}</h2>
          <p className="mt-5 max-w-xl text-lg text-paper/75">
            Tell us the product, quantity and destination port. We&apos;ll come back with specifications and a quotation.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={waLink()}>
              <WhatsAppIcon className="size-4" /> Enquire on WhatsApp
            </Button>
            <Button href={`mailto:${site.email}`} variant="outlineLight">
              <Mail className="size-4" /> Email us
            </Button>
          </div>
        </div>
        <ul className="space-y-px overflow-hidden rounded-2xl border border-gold-500/25">
          {site.phones.map((p) => (
            <li key={p}>
              <a
                href={tel(p)}
                className="flex items-center justify-between gap-4 bg-navy-950/40 px-6 py-5 transition hover:bg-navy-950/70"
              >
                <span className="flex items-center gap-3 text-lg tabular-nums">
                  <Phone className="size-5 text-gold-400" /> {p}
                </span>
                <span className="text-sm text-gold-300">Call</span>
              </a>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${site.email}`}
              className="flex items-center justify-between gap-4 bg-navy-950/40 px-6 py-5 transition hover:bg-navy-950/70"
            >
              <span className="flex min-w-0 items-center gap-3 break-words sm:text-lg">
                <Mail className="size-5 shrink-0 text-gold-400" /> <EmailText email={site.email} />
              </span>
              <span className="text-sm text-gold-300">Email</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
