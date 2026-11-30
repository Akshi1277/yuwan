import Image from "next/image";

/** Wordmark: YU + trident + AN over INTERNATIONALS, matching the printed brand. */
export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const big = size === "lg";
  return (
    <span className="inline-flex flex-col items-center leading-none text-gold-400">
      <span className={`flex items-end font-mark font-semibold ${big ? "text-5xl" : "text-[1.7rem]"}`}>
        YU
        <Image
          src="/logo-mark.png"
          alt=""
          width={big ? 52 : 34}
          height={big ? 67 : 44}
          className={big ? "-mb-2.5 -mx-0.5" : "-mb-1.5 -mx-px"}
          priority
        />
        AN
      </span>
      <span
        className={`mt-1 font-mark tracking-[0.32em] text-gold-300/90 ${big ? "text-sm" : "text-[0.55rem]"}`}
      >
        INTERNATIONALS
      </span>
    </span>
  );
}
