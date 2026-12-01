import Image from "next/image";

/** Wordmark: YU + trident + AN over INTERNATIONALS, matching the printed brand. */
export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const big = size === "lg";
  return (
    <span className="inline-flex flex-col items-center leading-none text-gold-400">
      <span className={`flex items-end font-mark font-semibold ${big ? "text-5xl" : "text-[1.9rem]"}`}>
        YU
        <Image
          src="/logo-mark.png"
          alt=""
          width={big ? 38 : 30}
          height={big ? 51 : 40}
          className={big ? "ml-0.5 -mr-2 -mb-2" : "ml-px -mr-1.5 -mb-1.5"}
          priority
        />
        AN
      </span>
      <span
        className={`mt-1 font-mark text-gold-300/90 ${big ? "text-sm tracking-[0.32em]" : "text-[0.6875rem] tracking-[0.2em]"}`}
      >
        INTERNATIONALS
      </span>
    </span>
  );
}
