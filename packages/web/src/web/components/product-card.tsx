import { useState } from "react";
import { Link } from "wouter";
import { motion } from "motion/react";
import { useCart } from "./cart";
import { packWeight, rupees } from "../lib/farm";

export type CatalogProduct = {
  slug: string;
  name: string;
  category: "apple" | "fruit" | "nut";
  tagline: string;
  taste: string;
  season: string;
  colour: string;
  grade: string;
  pricePerKg: number;
  image: string;
  packs: { kg: number; price: number; label: string }[];
  featured?: boolean;
  availability?: {
    state: "picking" | "pre-order" | "cold-store" | "sold-out";
    label: string;
    note: string;
    boxesLeft: number;
    dispatch: string;
  };
};

export const AVAIL_STYLE: Record<string, string> = {
  picking: "bg-leaf text-paper",
  "pre-order": "bg-bark text-paper",
  "cold-store": "bg-ink text-paper",
  "sold-out": "bg-ink/40 text-paper",
};

export function ProductCard({ product, index = 0 }: { product: CatalogProduct; index?: number }) {
  const { add } = useCart();
  const [packKg, setPackKg] = useState(product.packs[1]?.kg ?? product.packs[0]!.kg);
  const pack = product.packs.find((p) => p.kg === packKg) ?? product.packs[0]!;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: Math.min(index, 6) * 0.05 }}
      className="group flex flex-col bg-[#FFFDF8]"
    >
      <Link to={`/apple/${product.slug}`} className="block overflow-hidden border border-bark/35">
        <div className="relative aspect-4/5 overflow-hidden bg-blush">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          {product.featured && (
            <span className="label absolute left-3 top-3 border border-paper/70 bg-apple px-2 py-1 text-paper">
              Farm pick
            </span>
          )}
          {product.availability && (
            <span
              className={`label absolute bottom-3 left-3 px-2 py-1 ${
                AVAIL_STYLE[product.availability.state] ?? "bg-paper/90 text-ink"
              }`}
            >
              {product.availability.label}
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col border-x border-b border-bark/35 p-3 sm:p-4">
        <Link to={`/apple/${product.slug}`}>
          <h3 className="display text-base font-bold leading-tight hover:text-apple sm:text-xl">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-ink-soft sm:text-xs sm:tracking-[0.14em]">
          {product.tagline}
        </p>
        <p className="mt-3 hidden text-sm text-ink-soft sm:block">{product.taste}</p>
        {product.availability && product.availability.state !== "sold-out" && (
          <p className="mt-2 text-[11px] leading-snug text-ink-soft">
            <span className="text-apple">{product.availability.boxesLeft} boxes</span> left in this
            lot · {product.availability.dispatch}
          </p>
        )}

        <div className="mt-4 grid grid-cols-3 gap-1 sm:flex sm:flex-wrap sm:gap-1.5">
          {product.packs.map((p) => (
            <button
              key={p.kg}
              type="button"
              onClick={() => setPackKg(p.kg)}
              className={`border px-1 py-1 text-center text-[11px] whitespace-nowrap transition-colors sm:px-2.5 sm:text-xs ${
                p.kg === packKg
                  ? "border-apple bg-apple text-paper"
                  : "border-ink/25 text-ink hover:border-apple"
              }`}
            >
              {packWeight(p.kg)}
            </button>
          ))}
        </div>

        <div className="mt-auto flex flex-col gap-3 pt-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="display text-xl font-black sm:text-2xl">{rupees(pack.price)}</p>
            <p className="text-[11px] leading-snug text-ink-soft">
              {rupees(Math.round(pack.price / pack.kg))}/kg · {pack.label}
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary w-full !px-4 !py-2.5 sm:w-auto"
            onClick={() =>
              add({
                slug: product.slug,
                name: product.name,
                image: product.image,
                packKg: pack.kg,
                packLabel: pack.label,
                unitPrice: pack.price,
              })
            }
          >
            {product.availability?.state === "pre-order" ? "Pre-order" : "Add"}
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-4/5 border border-bark/20 bg-blush/60" />
      <div className="space-y-2 border-x border-b border-bark/20 p-4">
        <div className="h-5 w-3/4 bg-blush/70" />
        <div className="h-3 w-1/2 bg-blush/60" />
        <div className="h-3 w-full bg-blush/50" />
        <div className="h-9 w-full bg-blush/60" />
      </div>
    </div>
  );
}
