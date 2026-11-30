import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/Button";
import { ContactBand } from "@/components/ContactBand";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { getProduct, products, quoteLink, site, tel } from "@/data/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.intro,
    openGraph: { images: [p.image] },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const others = products.filter((o) => o.slug !== p.slug);

  return (
    <>
      {/* Hero */}
      <section className="bg-navy-950 text-paper">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <Link href="/products" className="inline-flex items-center gap-2 text-sm text-paper/60 hover:text-gold-300">
              <ArrowLeft className="size-4" /> All products
            </Link>
            <h1 className="rise mt-6 text-5xl leading-[1.05] sm:text-6xl">{p.name}</h1>
            <p className="rise mt-4 font-display text-xl text-gold-300 italic [animation-delay:100ms]">{p.headline}</p>
            <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-paper/75 [animation-delay:200ms]">{p.intro}</p>
            <ul className="rise mt-8 flex flex-wrap gap-2 [animation-delay:250ms]">
              {p.pillars.map((t) => (
                <li key={t} className="rounded-full border border-gold-500/40 px-4 py-1.5 text-sm text-gold-300">
                  {t}
                </li>
              ))}
            </ul>
            <div className="rise mt-10 flex flex-wrap gap-3 [animation-delay:300ms]">
              <Button href={quoteLink(p.name)}>
                <WhatsAppIcon className="size-4" /> Request a quote
              </Button>
              <Button href={tel(site.phones[0])} variant="outlineLight">
                <Phone className="size-4" /> {site.phones[0]}
              </Button>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image src={p.image} alt={p.imageAlt} fill priority sizes={p.imageWide ? "(min-width: 1024px) 80vw, 190vw" : "(min-width: 1024px) 50vw, 100vw"} className="settle object-cover" />
          </div>
        </div>
      </section>

      {/* Specs (banana) */}
      {p.specs && (
        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-3xl sm:text-4xl">Product specifications</h2>
              <p className="text-muted">Per 40 ft reefer container load</p>
            </div>
            <dl className="mt-10 grid overflow-hidden rounded-2xl border border-line bg-white sm:grid-cols-2">
              {p.specs.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4 border-b border-line p-6 sm:odd:border-r">
                  <Icon className="mt-0.5 size-5 shrink-0 text-gold-500" strokeWidth={1.7} />
                  <div>
                    <dt className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">{label}</dt>
                    <dd className="mt-1 text-lg font-medium tabular-nums">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* Highlights */}
      <section className={`${p.specs ? "border-t border-line bg-cream" : ""} py-20 sm:py-24`}>
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div className={`relative aspect-[4/3] overflow-hidden rounded-[1.75rem] ${p.specs ? "lg:order-2" : ""}`}>
            <Image src={p.secondImage} alt={p.secondAlt} fill sizes="(min-width: 1024px) 67vw, 135vw" className="object-cover" />
          </div>
          <div>
            <h2 className="text-3xl sm:text-4xl">Why buyers choose our {p.name}</h2>
            <ul className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {p.highlights.map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <span className="grid size-11 place-items-center rounded-full bg-navy-900 text-gold-400">
                    <Icon className="size-5" strokeWidth={1.7} />
                  </span>
                  <p className="mt-4 font-semibold">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-10 font-display text-2xl text-gold-700 italic">{p.closing}</p>
          </div>
        </div>
      </section>

      {/* Ideal for (towels) */}
      {p.idealFor && (
        <section className="border-t border-line bg-cream py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className="text-center text-3xl sm:text-4xl">Ideal for</h2>
            <ul className="mt-12 grid grid-cols-2 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
              {p.idealFor.map(({ icon: Icon, title }) => (
                <li key={title} className="flex flex-col items-center gap-4 px-3 text-center text-sm font-medium">
                  <span className="grid size-16 place-items-center rounded-full border border-gold-500/50 bg-navy-900 text-gold-400">
                    <Icon className="size-7" strokeWidth={1.5} />
                  </span>
                  {title}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Other products */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-2xl sm:text-3xl">Other featured products</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/products/${o.slug}`} className="group flex items-center gap-5 rounded-2xl border border-line bg-white p-4 transition hover:border-gold-500">
                  <span className="relative size-24 shrink-0 overflow-hidden rounded-xl">
                    <Image src={o.image} alt="" fill sizes="160px" className="object-cover" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-xl">{o.name}</span>
                    <span className="mt-1 block text-sm text-muted">{o.short}</span>
                  </span>
                  <ArrowRight className="size-5 shrink-0 text-gold-500 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand title={`Ready to order ${p.name}?`} />
    </>
  );
}
