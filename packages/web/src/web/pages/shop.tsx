import { useMemo, useState } from "react";
import { useSearchParams } from "wouter";
import { motion } from "motion/react";
import { useCatalog } from "../queries/catalog";
import { ProductCard, ProductCardSkeleton, type CatalogProduct } from "../components/product-card";
import { FARM } from "../lib/farm";

type Filter = "all" | "apple" | "fruit" | "nut";

const TABS: { key: Filter; label: string }[] = [
  { key: "all", label: "Everything" },
  { key: "apple", label: "Apples" },
  { key: "fruit", label: "Other fruit" },
  { key: "nut", label: "Nuts & dry fruit" },
];

const SORTS = [
  { key: "featured", label: "Farm order" },
  { key: "price-low", label: "Price: low to high" },
  { key: "price-high", label: "Price: high to low" },
  { key: "name", label: "Name A–Z" },
] as const;

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const { data, isLoading } = useCatalog();
  const [sort, setSort] = useState<(typeof SORTS)[number]["key"]>("featured");
  const [query, setQuery] = useState("");

  const category = (params.get("category") as Filter) || "all";

  const products = useMemo(() => {
    let list = ((data ?? []) as CatalogProduct[]).slice();
    if (category !== "all") list = list.filter((p) => p.category === category);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.taste.toLowerCase().includes(q),
      );
    }
    if (sort === "price-low") list.sort((a, b) => a.pricePerKg - b.pricePerKg);
    if (sort === "price-high") list.sort((a, b) => b.pricePerKg - a.pricePerKg);
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "featured")
      list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    return list;
  }, [data, category, query, sort]);

  const setCategory = (key: Filter) => {
    const next = new URLSearchParams(params);
    if (key === "all") next.delete("category");
    else next.set("category", key);
    setParams(next);
  };

  return (
    <>
      <section className="border-b border-ink/10 bg-paper-deep">
        <div className="mx-auto max-w-[1240px] px-6 py-16 lg:px-10 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <p className="label text-apple">Harvest {FARM.harvest}</p>
            <h1 className="display mt-3 text-5xl font-black lg:text-7xl">The shop</h1>
            <p className="mt-5 max-w-2xl text-ink-soft">
              Boxes are graded and packed on the farm after you order. Prices are per box, delivery
              is charged at checkout — free above ₹3,000. Pay by UPI to {FARM.phone} or cash on
              delivery.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-6 py-10 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-5">
          <div className="flex flex-wrap gap-2">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setCategory(tab.key)}
                className={`label border px-4 py-2.5 transition-colors ${
                  category === tab.key
                    ? "border-apple bg-apple text-paper"
                    : "border-ink/25 text-ink hover:border-apple hover:text-apple"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
            <input
              className="field sm:w-56"
              placeholder="Search a variety…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <select
              className="field sm:w-52"
              value={sort}
              onChange={(e) => setSort(e.target.value as (typeof SORTS)[number]["key"])}
            >
              {SORTS.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="label mt-5 text-ink-soft">
          {isLoading ? "Loading the crop…" : `${products.length} product${products.length === 1 ? "" : "s"}`}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 pb-10 sm:gap-6 lg:grid-cols-4">
          {isLoading
            ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : products.map((product, i) => (
                <ProductCard key={product.slug} product={product} index={i} />
              ))}
        </div>

        {!isLoading && products.length === 0 && (
          <div className="frame my-10 px-8 py-20 text-center">
            <p className="display text-2xl font-black">Nothing matches that</p>
            <p className="mt-3 text-ink-soft">
              Try another spelling, or clear the search to see the full catalogue.
            </p>
            <button type="button" className="btn btn-ghost mt-6" onClick={() => setQuery("")}>
              Clear search
            </button>
          </div>
        )}
      </section>
    </>
  );
}
