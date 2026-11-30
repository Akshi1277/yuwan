import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ContactBand } from "@/components/ContactBand";
import { PageHeader } from "@/components/PageHeader";
import { categories, industries, products } from "@/data/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Rice, G9 Cavendish bananas, terry towels, textiles, industrial products, food ingredients and chemicals: export products from Yuwan Internationals.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader title="Products & services">
        Import, export and global trade solutions. Our three featured lines are supplied in volume; everything else is
        sourced to order from trusted Indian manufacturers.
      </PageHeader>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl sm:text-4xl">Featured products</h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-cream">
                    <Image
                      src={p.image}
                      alt={p.imageAlt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition duration-[1200ms] ease-out-expo group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/90 to-transparent p-6 pt-20">
                      <h3 className="text-2xl text-paper">{p.name}</h3>
                      <p className="mt-1 text-sm text-paper/80">{p.short}</p>
                    </div>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-navy-900 group-hover:text-gold-700">
                    View specifications <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-line bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl sm:text-4xl">Product categories</h2>
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {categories.map(({ icon: Icon, title, items }) => (
              <li key={title} className="grid gap-5 py-9 md:grid-cols-[3.5rem_1fr_1.6fr] md:items-start md:gap-8">
                <Icon className="size-9 text-gold-500" strokeWidth={1.4} />
                <h3 className="text-2xl sm:text-3xl">{title}</h3>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {items.map((it) => (
                    <li key={it} className="flex items-center gap-2.5 text-muted">
                      <Check className="size-4 shrink-0 text-gold-500" /> {it}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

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

      <ContactBand title="Need something not listed here?" />
    </>
  );
}
