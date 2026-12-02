import { EmailText } from "@/components/EmailText";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { nav, products, site, tel, waLink } from "@/data/site";
import { Logo } from "./Logo";
import { Year } from "./Year";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-paper/75">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo size="lg" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed">
            Import · Export · Global trade solutions. {site.promise}.
          </p>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-gold-400 uppercase">Explore</h2>
          <ul className="mt-3 text-sm [&_a]:min-h-11 sm:[&_a]:min-h-9 [&_a]:inline-flex [&_a]:items-center">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-gold-300">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-gold-400 uppercase">Featured</h2>
          <ul className="mt-3 text-sm [&_a]:min-h-11 sm:[&_a]:min-h-9 [&_a]:inline-flex [&_a]:items-center">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="hover:text-gold-300">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-gold-400 uppercase">Get in touch</h2>
          <ul className="mt-3 text-sm [&_a]:min-h-11 sm:[&_a]:min-h-9 [&_a]:inline-flex [&_a]:items-center">
            {site.phones.map((p) => (
              <li key={p}>
                <a href={tel(p)} className="inline-flex items-center gap-2.5 hover:text-gold-300">
                  <Phone className="size-4 text-gold-400" /> {p}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 break-words hover:text-gold-300">
                <Mail className="size-4 shrink-0 text-gold-400" /> <EmailText email={site.email} />
              </a>
            </li>
            <li>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 hover:text-gold-300">
                <WhatsAppIcon className="size-4 text-gold-400" /> Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-paper/50 sm:flex-row sm:justify-between sm:px-8">
          <p>© <Year /> {site.name}. All rights reserved.</p>
          <p className="font-mark tracking-[0.25em] text-gold-400/70">{site.tagline.toUpperCase()}</p>
        </div>
      </div>
    </footer>
  );
}
