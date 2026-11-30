import Link from "next/link";
import type { ReactNode } from "react";

const styles = {
  gold: "bg-gold-500 text-navy-950 hover:bg-gold-400 shadow-[0_6px_20px_-8px_rgba(196,154,60,0.7)]",
  navy: "bg-navy-900 text-paper hover:bg-navy-800 shadow-[0_6px_20px_-10px_rgba(13,28,59,0.7)]",
  outlineLight: "border border-paper/40 text-paper hover:border-gold-400 hover:text-gold-300",
  outlineDark: "border border-navy-900/25 text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-paper",
};

export function Button({
  href,
  children,
  variant = "gold",
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof styles;
  external?: boolean;
}) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition duration-300 ease-out-expo hover:-translate-y-0.5 ${styles[variant]}`;
  if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
