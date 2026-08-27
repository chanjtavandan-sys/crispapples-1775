import { Link } from "wouter";
import { motion } from "motion/react";
import { ArrowRight, Mountain, Truck, ScissorsLineDashed, Wallet } from "lucide-react";
import { useCatalog } from "../queries/catalog";
import { ProductCard, ProductCardSkeleton, type CatalogProduct } from "../components/product-card";
import { FARM, WHATSAPP_URL, rupees } from "../lib/farm";
import { Punct } from "../components/punct";
import { Reviews } from "../components/reviews";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
};

function Hero() {
  return (
    <section className="relative">
      <div className="relative h-[86vh] min-h-[560px] w-full overflow-hidden">
        <motion.img
          src="/images/hero-orchard.jpg"
          alt="Apple orchard in Jubbal, Himachal Pradesh"
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/65 via-ink/35 to-ink/75" />

        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-[1240px] px-6 lg:px-10">
            <div className="max-w-2xl">
              <motion.p
                className="label text-blush"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
              >
                {FARM.village} · {FARM.district} · {FARM.state}
              </motion.p>

              <motion.h1
                className="display mt-5 text-[13vw] font-black leading-[0.9] text-paper sm:text-[74px] lg:text-[92px]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
              >
                Apples grown
                <br />
                <span className="text-blush">at 7,500 feet</span>
              </motion.h1>

              <motion.p
                className="mt-6 max-w-lg text-[17px] leading-relaxed text-paper/85"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45 }}
              >
                A family orchard standing between {FARM.altitude} in the hills above Jubbal. Picked
                ripe, graded by hand and packed the same day by {FARM.owner} and family — sent
                straight to your door, never through a mandi.
              </motion.p>

              <motion.div
                className="mt-9 flex flex-wrap gap-3"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
              >
                <Link to="/shop" className="btn btn-primary">
                  Shop this harvest <ArrowRight size={15} />
                </Link>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn border border-paper/50 text-paper hover:bg-paper hover:text-ink"
                >
                  Order on WhatsApp
                </a>
              </motion.div>
            </div>
          </div>
        </div>

        <motion.div
          className="pointer-events-none absolute inset-6 border border-paper/25 lg:inset-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <div className="absolute inset-[7px] border border-paper/15" />
        </motion.div>
      </div>

      <div className="border-b border-ink/10 bg-paper-deep">
        <div className="mx-auto grid max-w-[1240px] grid-cols-2 divide-x divide-ink/10 px-6 lg:grid-cols-4 lg:px-10">
          {[
            { k: FARM.altitude, v: "Orchard altitude" },
            { k: "15+", v: "Apple varieties" },
            { k: FARM.harvest, v: "Harvest window" },
            { k: "0", v: "Middlemen" },
          ].map((stat) => (
            <div key={stat.v} className="px-4 py-7 text-center first:pl-0">
              <p className="display text-2xl font-black text-apple lg:text-[28px]"><Punct>{stat.k}</Punct></p>
              <p className="label mt-2 text-ink-soft">{stat.v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Featured({ products, loading }: { products: CatalogProduct[]; loading: boolean }) {
  return (
    <section className="mx-auto max-w-[1240px] px-6 py-20 lg:px-10 lg:py-28">
      <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="label text-apple">This season&rsquo;s pick</p>
          <h2 className="display mt-3 text-4xl font-black lg:text-6xl">The apple table</h2>
          <p className="mt-4 max-w-xl text-ink-soft">
            Every strain on the farm, with the taste and the picking window written out — so you can
            order the apple you actually want instead of whatever the market had left.
          </p>
        </div>
        <Link to="/shop" className="btn btn-ghost">
          All varieties <ArrowRight size={15} />
        </Link>
      </motion.div>

      <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)
          : products.map((product, i) => (
              <ProductCard key={product.slug} product={product} index={i} />
            ))}
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="bg-blush/60">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-28">
        <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="frame p-3">
          <img
            src="/images/packing.jpg"
            alt="Grading and packing apples at the farm"
            className="h-full w-full object-cover"
          />
        </motion.div>

        <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }}>
          <p className="label text-apple">The family behind the box</p>
          <h2 className="display mt-3 text-4xl font-black lg:text-5xl">
            Grown by {FARM.owner}
          </h2>
          <div className="mt-6 space-y-4 text-ink-soft">
            <p>
              CRISP APPLE&rsquo;S is a working orchard, not a brand built on somebody else&rsquo;s
              fruit. The trees sit on steep terraces above {FARM.village}, high enough that snow
              still sits on the blocks in March and the fruit gets the long cold nights it needs to
              build colour and sugar.
            </p>
            <p>
              Harvest runs from August into December, variety by variety. Nothing is picked early to
              catch a price. Boxes are graded in the packhouse on the farm, lined, and dispatched
              within a day of picking.
            </p>
            <p>
              If you want a specific size, a mixed crate, or a season-long standing order, message us
              on WhatsApp and we will pack to it.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/orchard" className="btn btn-primary">
              Visit the orchard
            </Link>
            <Link to="/contact" className="btn btn-ghost">
              Bulk &amp; wholesale
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function OtherFruit({ products }: { products: CatalogProduct[] }) {
  return (
    <section className="mx-auto max-w-[1240px] px-6 py-20 lg:px-10 lg:py-28">
      <motion.div {...fadeUp} transition={{ duration: 0.6 }}>
        <p className="label text-apple">Beyond apples</p>
        <h2 className="display mt-3 text-4xl font-black lg:text-6xl">
          Stone fruit, pears &amp; dry fruit
        </h2>
        <p className="mt-4 max-w-2xl text-ink-soft">
          The same orchard grows plums, apricots, cherries, peaches, pears and kiwi through the
          summer, and we cure walnuts, almonds, chilgoza and sun-dried apricots after the apple
          season closes.
        </p>
      </motion.div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {products.slice(0, 5).map((product, i) => (
          <motion.div
            key={product.slug}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
          >
            <Link to={`/apple/${product.slug}`} className="group block">
              <div className="aspect-square overflow-hidden border border-bark/35">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="display mt-3 text-lg font-bold group-hover:text-apple">{product.name}</p>
              <p className="text-xs text-ink-soft">
                from {rupees(product.packs[0]?.price ?? 0)} · {product.season}
              </p>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mt-10">
        <Link to="/shop?category=fruit" className="btn btn-ghost">
          See fruits &amp; nuts <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      icon: Mountain,
      title: "Grown high",
      text: `Terraced blocks between ${FARM.altitude}, cold nights, no forced ripening.`,
    },
    {
      icon: ScissorsLineDashed,
      title: "Picked to order",
      text: "We pick and grade against the day's orders, then line and pack the box on the farm.",
    },
    {
      icon: Truck,
      title: "Sent to your door",
      text: "Himachal and nearby states. Free delivery above ₹3,000, otherwise ₹120–₹190.",
    },
    {
      icon: Wallet,
      title: "Pay how you like",
      text: `UPI to ${FARM.phone} or cash on delivery. A receipt lands on your phone either way.`,
    },
  ];

  return (
    <section className="border-y border-ink/10 bg-ink text-paper">
      <div className="mx-auto max-w-[1240px] px-6 py-20 lg:px-10 lg:py-24">
        <motion.h2 {...fadeUp} transition={{ duration: 0.6 }} className="display text-4xl font-black text-blush lg:text-5xl">
          From tree to doorstep
        </motion.h2>
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="flex h-12 w-12 items-center justify-center border border-paper/30 text-blush">
                <step.icon size={20} />
              </div>
              <p className="display mt-5 text-xl font-bold">
                {String(i + 1).padStart(2, "0")} · {step.title}
              </p>
              <p className="mt-3 text-sm text-paper/70">{step.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaBand() {
  return (
    <section className="mx-auto max-w-[1240px] px-6 py-20 lg:px-10 lg:py-24">
      <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="frame relative overflow-hidden">
        <img
          src="/images/harvest-baskets.jpg"
          alt="Freshly harvested apples in baskets"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/60" />
        <div className="relative px-8 py-16 text-center lg:px-16 lg:py-24">
          <p className="label text-blush">Harvest {FARM.harvest}</p>
          <h2 className="display mx-auto mt-4 max-w-2xl text-4xl font-black text-paper lg:text-6xl">
            Book a box before the block is picked out
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-paper/80">
            Popular strains go first. Tell us the variety and size you want and we will hold it for
            your delivery date.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/shop" className="btn btn-primary">
              Start an order
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="btn border border-paper/50 text-paper hover:bg-paper hover:text-ink"
            >
              Talk to the farm
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default function Index() {
  const { data, isLoading } = useCatalog();
  const all = (data ?? []) as CatalogProduct[];
  const apples = all.filter((p) => p.category === "apple");
  const featured = apples.filter((p) => p.featured).slice(0, 4);
  const showcase = featured.length >= 4 ? featured : apples.slice(0, 4);
  const others = all.filter((p) => p.category !== "apple");

  return (
    <>
      <Hero />
      <Featured products={showcase} loading={isLoading} />
      <Story />
      <HowItWorks />
      <Reviews limit={3} />
      {others.length > 0 && <OtherFruit products={others} />}
      <CtaBand />
    </>
  );
}
