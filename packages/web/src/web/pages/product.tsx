import { useState } from "react";
import { Link, useParams } from "wouter";
import { motion } from "motion/react";
import { ArrowLeft, Check, Minus, Plus } from "lucide-react";
import { useCatalog, useProduct } from "../queries/catalog";
import { useCart } from "../components/cart";
import { ProductCard, type CatalogProduct } from "../components/product-card";
import { FARM, WHATSAPP_URL, packWeight, rupees } from "../lib/farm";

export default function ProductPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const { data: product, isLoading, isError } = useProduct(slug);
  const { data: catalog } = useCatalog();
  const { add, setOpen } = useCart();
  const [packKg, setPackKg] = useState<number | null>(null);
  const [qty, setQty] = useState(1);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-[1240px] animate-pulse px-6 py-20 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="aspect-4/5 bg-blush/60" />
          <div className="space-y-4">
            <div className="h-4 w-32 bg-blush/70" />
            <div className="h-12 w-3/4 bg-blush/70" />
            <div className="h-24 w-full bg-blush/50" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="mx-auto max-w-[720px] px-6 py-32 text-center lg:px-10">
        <p className="label text-apple">Not found</p>
        <h1 className="display mt-4 text-4xl font-black">We don&rsquo;t grow that one</h1>
        <p className="mt-4 text-ink-soft">
          That variety isn&rsquo;t on the farm — have a look at what is in season instead.
        </p>
        <Link to="/shop" className="btn btn-primary mt-8">
          Back to the shop
        </Link>
      </div>
    );
  }

  const packs = product.packs;
  const active = packs.find((p) => p.kg === packKg) ?? packs[1] ?? packs[0]!;
  const related = ((catalog ?? []) as CatalogProduct[])
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 4);

  const addToBasket = () => {
    add(
      {
        slug: product.slug,
        name: product.name,
        image: product.image,
        packKg: active.kg,
        packLabel: active.label,
        unitPrice: active.price,
      },
      qty,
    );
    setOpen(true);
  };

  return (
    <>
      <section className="mx-auto max-w-[1240px] px-6 pt-10 lg:px-10">
        <Link to="/shop" className="label inline-flex items-center gap-2 text-ink-soft hover:text-apple">
          <ArrowLeft size={14} /> All varieties
        </Link>
      </section>

      <section className="mx-auto grid max-w-[1240px] gap-12 px-6 py-10 lg:grid-cols-[1.05fr_1fr] lg:px-10 lg:py-16">
        <motion.div
          className="frame p-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p className="label text-apple">
            {product.category === "apple" ? "Apple variety" : product.category === "nut" ? "Nuts & dry fruit" : "Orchard fruit"}
          </p>
          <h1 className="display mt-3 text-5xl font-black leading-[0.95] lg:text-6xl">
            {product.name}
          </h1>
          <p className="mt-3 text-sm uppercase tracking-[0.16em] text-ink-soft">{product.tagline}</p>

          <p className="mt-6 text-ink-soft">{product.description}</p>

          {product.availability && (
            <div
              className={`mt-6 border-l-4 bg-[#FFFDF8] p-4 ${
                product.availability.state === "picking"
                  ? "border-leaf"
                  : product.availability.state === "sold-out"
                    ? "border-ink/30"
                    : "border-bark"
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="label text-ink">{product.availability.label}</p>
                {product.availability.state !== "sold-out" && (
                  <p className="label text-apple">
                    {product.availability.boxesLeft} boxes left in this lot
                  </p>
                )}
              </div>
              <p className="mt-2 text-sm text-ink-soft">{product.availability.note}</p>
              <p className="label mt-2 text-ink-soft">{product.availability.dispatch}</p>
            </div>
          )}

          <dl className="mt-8 grid grid-cols-1 gap-px border border-ink/15 bg-ink/10 sm:grid-cols-2">
            {[
              ["Taste", product.taste],
              ["Colour", product.colour],
              ["Picking window", product.season],
              ["Grade", product.grade],
            ].map(([k, v]) => (
              <div key={k} className="bg-[#FFFDF8] px-4 py-3">
                <dt className="label text-ink-soft">{k}</dt>
                <dd className="mt-1 text-sm">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8">
            <p className="label text-ink-soft">Choose a box</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {packs.map((p) => (
                <button
                  key={p.kg}
                  type="button"
                  onClick={() => setPackKg(p.kg)}
                  className={`border px-4 py-3 text-left transition-colors ${
                    p.kg === active.kg
                      ? "border-apple bg-apple/8"
                      : "border-ink/20 hover:border-apple"
                  }`}
                >
                  <span className="display block text-lg font-bold">{packWeight(p.kg)}</span>
                  <span className="block text-xs text-ink-soft">{p.label}</span>
                  <span className="mt-1 block text-sm font-medium">{rupees(p.price)}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-ink/15 pt-8">
            <div className="flex items-center border border-ink/25">
              <button
                type="button"
                className="px-3 py-3 hover:text-apple"
                onClick={() => setQty((v) => Math.max(1, v - 1))}
                aria-label="Reduce quantity"
              >
                <Minus size={15} />
              </button>
              <span className="w-10 text-center text-sm font-medium">{qty}</span>
              <button
                type="button"
                className="px-3 py-3 hover:text-apple"
                onClick={() => setQty((v) => Math.min(50, v + 1))}
                aria-label="Increase quantity"
              >
                <Plus size={15} />
              </button>
            </div>

            <div>
              <p className="display text-3xl font-black">{rupees(active.price * qty)}</p>
              <p className="text-xs text-ink-soft">
                {rupees(Math.round(active.price / active.kg))}/kg · {packWeight(active.kg * qty)} total
              </p>
            </div>

            <button type="button" className="btn btn-primary ml-auto" onClick={addToBasket}>
              {product.availability?.state === "pre-order" ? "Pre-order this box" : "Add to basket"}
            </button>
          </div>

          <ul className="mt-8 space-y-2 text-sm text-ink-soft">
            {[
              "Picked and graded after you order — nothing sits in cold store for weeks",
              "Free delivery above ₹3,000, otherwise ₹120 in Himachal / ₹190 nearby states",
              `Pay by UPI to ${FARM.phone} or cash on delivery`,
            ].map((line) => (
              <li key={line} className="flex gap-2">
                <Check size={16} className="mt-0.5 shrink-0 text-leaf" /> {line}
              </li>
            ))}
          </ul>

          <p className="mt-6 text-sm text-ink-soft">
            Want a different size, a mixed crate or a wholesale rate?{" "}
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="text-apple underline">
              Message the farm on WhatsApp
            </a>
            .
          </p>
        </motion.div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-[1240px] border-t border-ink/10 px-6 py-16 lg:px-10 lg:py-20">
          <h2 className="display text-3xl font-black lg:text-4xl">Also from this block</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
