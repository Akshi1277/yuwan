import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/Button";
import { ContactBand } from "@/components/ContactBand";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { about, categories, industries, products, quoteLink, reasons, site, values, waLink } from "@/data/site";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col overflow-hidden bg-navy-950 text-paper">
        <Image
          src="/images/hero-port.jpg"
          alt="Container ships being loaded at a busy port at dusk"
          fill
          priority
          sizes="(max-width: 768px) 250vw, 100vw"
          className="settle -z-10 object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/30" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-navy-950 to-transparent" />

        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 pt-12 pb-10 sm:px-8 lg:pt-14">
          {/* Hero copy sits centred in one screen; the benefits row is pinned to the bottom. */}
          <div className="my-auto">
            <p className="rise font-display text-xl text-gold-300 italic sm:text-2xl">{site.promise}</p>
            <h1 className="rise mt-5 max-w-4xl text-[clamp(3rem,min(6.5vw,8.5svh),5.5rem)] leading-[1.02] [animation-delay:100ms]">
              Premium Indian products, delivered worldwide.
            </h1>
            <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-paper/80 [animation-delay:200ms]">
              Quality products, global reach. Yuwan Internationals sources rice, fresh produce, textiles and more from
              trusted Indian suppliers and ships them to buyers across the world.
            </p>
            <div className="rise mt-8 flex flex-wrap gap-3 [animation-delay:300ms]">
              <Button href={waLink()}>
                <WhatsAppIcon className="size-4" /> Enquire on WhatsApp
              </Button>
              <Button href="#featured" variant="outlineLight">
                Explore products <ArrowRight className="size-4" />
              </Button>
            </div>
          </div>

          <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-gold-500/25 pt-8 sm:grid-cols-3 lg:grid-cols-6">
            {values.map(({ icon: Icon, title }) => (
              <li key={title} className="flex items-start gap-3 text-sm text-paper/85">
                <Icon className="mt-0.5 size-5 shrink-0 text-gold-400" strokeWidth={1.6} />
                {title}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured products */}
      <section id="featured" className="scroll-mt-20 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-2xl text-4xl leading-tight sm:text-5xl">Our featured exports</h2>
            <p className="max-w-md text-muted">
              Three product lines we supply in volume, with consistent quality and export-ready packing.
            </p>
          </div>

          <div className="mt-16 space-y-24 sm:space-y-32">
            {products.map((p, i) => (
              <article key={p.slug} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <Link
                  href={`/products/${p.slug}`}
                  className={`group relative block aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-cream lg:col-span-7 ${
                    i % 2 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={p.image}
                    alt={p.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover transition duration-[1200ms] ease-out-expo group-hover:scale-[1.04]"
                  />
                  <ul className="absolute bottom-5 left-5 flex flex-wrap gap-2">
                    {p.pillars.map((t) => (
                      <li key={t} className="rounded-full bg-navy-950/80 px-3.5 py-1.5 text-xs font-medium text-paper backdrop-blur">
                        {t}
                      </li>
                    ))}
                  </ul>
                </Link>

                <div className="lg:col-span-5">
                  <h3 className="text-3xl leading-tight sm:text-4xl">{p.name}</h3>
                  <p className="mt-2 font-display text-lg text-gold-700 italic">{p.short}</p>
                  <p className="mt-5 leading-relaxed text-muted">{p.intro}</p>
                  <ul className="mt-7 grid gap-4 sm:grid-cols-2">
                    {p.highlights.slice(0, 4).map(({ icon: Icon, title }) => (
                      <li key={title} className="flex items-center gap-3 text-sm font-medium">
                        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy-900 text-gold-400">
                          <Icon className="size-4" strokeWidth={1.8} />
                        </span>
                        {title}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-9 flex flex-wrap gap-3">
                    <Button href={`/products/${p.slug}`} variant="navy">
                      View details <ArrowRight className="size-4" />
                    </Button>
                    <Button href={quoteLink(p.name)} variant="outlineDark">
                      <WhatsAppIcon className="size-4" /> Get a quote
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Products & services */}
      <section className="border-y border-line bg-cream py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-4xl leading-tight sm:text-5xl">Products &amp; services</h2>
            <p className="mt-5 max-w-sm leading-relaxed text-muted">
              Import, export and global trade solutions across five product families. Custom orders and bulk supply
              on request.
            </p>
            <Link
              href="/products"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-navy-900 underline decoration-gold-500 decoration-2 hover:text-gold-700"
            >
              See all products <ArrowRight className="size-4" />
            </Link>
          </div>

          <ul className="divide-y divide-line border-y border-line">
            {categories.map(({ icon: Icon, title, items }) => (
              <li key={title} className="grid gap-4 py-7 sm:grid-cols-[auto_1fr] sm:gap-8">
                <Icon className="size-8 text-gold-500" strokeWidth={1.4} />
                <div>
                  <h3 className="text-2xl">{title}</h3>
                  <p className="mt-2 text-muted">{items.join(" · ")}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-center text-3xl sm:text-4xl">Key industries we serve</h2>
          <ul className="mt-12 grid grid-cols-2 gap-y-10 sm:grid-cols-4 lg:grid-cols-7">
            {industries.map(({ icon: Icon, title }) => (
              <li key={title} className="flex flex-col items-center gap-4 px-2 text-center text-sm font-medium">
                <span className="grid size-16 place-items-center rounded-full border border-gold-500/50 bg-navy-900 text-gold-400">
                  <Icon className="size-7" strokeWidth={1.5} />
                </span>
                {title}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* About + why */}
      <section className="pb-24 sm:pb-32">
        <div className="mx-auto grid max-w-7xl items-start gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem]">
            <Image
              src="/images/port-terminal.jpg"
              alt="Aerial view of a container terminal at night"
              fill
              sizes="(min-width: 1024px) 95vw, 190vw"
              className="object-cover"
            />
            <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950 to-transparent p-8 pt-24 font-display text-3xl text-paper italic">
              {site.tagline}
            </p>
          </div>

          <div>
            <h2 className="text-4xl leading-tight sm:text-5xl">Bridging markets, building opportunities</h2>
            {about.map((t) => (
              <p key={t} className="mt-5 text-lg leading-relaxed text-muted">
                {t}
              </p>
            ))}

            <h3 className="mt-14 text-2xl">Why choose Yuwan</h3>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {reasons.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-5 py-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-navy-900 text-gold-400">
                    <Icon className="size-5" strokeWidth={1.7} />
                  </span>
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-navy-900 underline decoration-gold-500 decoration-2 hover:text-gold-700"
            >
              More about us <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
