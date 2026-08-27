import { Link } from "wouter";
import { motion } from "motion/react";
import { FARM, WHATSAPP_URL } from "../lib/farm";
import { Reviews } from "../components/reviews";

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-70px" },
};

const CALENDAR = [
  { month: "March – April", work: "Bloom and pollination across the blocks" },
  { month: "May – June", work: "Thinning, cherries and early apricots come in" },
  { month: "July", work: "Plums, peaches and pears; apples start colouring" },
  { month: "August", work: "Early Delicious strains — Tydeman's, Rich-A-Red" },
  { month: "September", work: "Peak apple harvest: Royal, Red Delicious, Gala, spurs" },
  { month: "October", work: "Golden Delicious, Fuji, Granny Smith, Red Gold" },
  { month: "November – December", work: "Late fruit, walnuts, chilgoza, sun-dried apricots" },
];

export default function Orchard() {
  return (
    <>
      <section className="relative h-[70vh] min-h-[460px] overflow-hidden">
        <motion.img
          src="/images/orchard-valley.jpg"
          alt="Terraced apple orchards above Jubbal"
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="absolute inset-0 bg-ink/55" />
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-[1240px] px-6 pb-16 lg:px-10 lg:pb-20">
            <p className="label text-blush">
              {FARM.village}, Tehsil Jubbal · District {FARM.district}
            </p>
            <h1 className="display mt-4 max-w-3xl text-5xl font-black text-paper lg:text-7xl">
              The orchard between 7,250 and 7,700 feet
            </h1>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-6 border border-paper/25 lg:inset-8">
          <div className="absolute inset-[7px] border border-paper/15" />
        </div>
      </section>

      <section className="mx-auto grid max-w-[1240px] gap-12 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-28">
        <motion.div {...fadeUp} transition={{ duration: 0.6 }}>
          <p className="label text-apple">Where we grow</p>
          <h2 className="display mt-3 text-4xl font-black lg:text-5xl">
            High, cold and steep — the way apples like it
          </h2>
          <div className="mt-6 space-y-4 text-ink-soft">
            <p>
              Jubbal sits in the upper Shimla belt, the part of Himachal that grows the country&rsquo;s
              best apples for one plain reason: altitude. Our blocks run from {FARM.altitude}. At
              that height the trees get a long, properly cold winter, a slow spring bloom, and
              nights in September that drop sharply after warm days — the exact swing that puts
              colour on the skin and sugar in the flesh.
            </p>
            <p>
              The land is terraced by hand and worked the same way. Everything is carried down in
              baskets; no machine can hold the slope. What that costs us in labour, it pays back in
              fruit that has never been rushed.
            </p>
            <p>
              We grow more than fifteen apple strains so the harvest spreads across four months
              instead of one frantic fortnight. That is also why you can order a specific taste —
              an early crisp Gala, a classic mellow Royal, a tart Granny Smith for the kitchen —
              rather than whatever is on the truck.
            </p>
          </div>
        </motion.div>

        <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }} className="space-y-6">
          <div className="frame p-3">
            <img
              src="/images/orchard-village.jpg"
              alt="Village and orchards in the Shimla hills"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="border border-ink/15 bg-blush/50 p-6">
            <p className="label text-apple">The farm at a glance</p>
            <dl className="mt-4 space-y-3 text-sm">
              {[
                ["Owner", FARM.owner],
                ["Location", `${FARM.village}, ${FARM.district}, ${FARM.state}`],
                ["Altitude", FARM.altitude],
                ["Harvest", FARM.harvest],
                ["Apple strains", "15+ including Delicious, Gala, Fuji, Golden, Granny Smith"],
                ["Also grown", "Plums, apricots, cherries, peaches, pears, kiwi, walnuts, almonds, chilgoza"],
              ].map(([k, v]) => (
                <div key={k} className="flex flex-col border-b border-ink/10 pb-3 last:border-0 last:pb-0 sm:flex-row sm:gap-4">
                  <dt className="label w-40 shrink-0 text-ink-soft">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </section>

      <section className="border-y border-ink/10 bg-paper-deep">
        <div className="mx-auto max-w-[1240px] px-6 py-20 lg:px-10 lg:py-24">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }}>
            <p className="label text-apple">The year on the farm</p>
            <h2 className="display mt-3 text-4xl font-black lg:text-5xl">Orchard calendar</h2>
          </motion.div>
          <div className="mt-12 divide-y divide-ink/15 border-y border-ink/15">
            {CALENDAR.map((row, i) => (
              <motion.div
                key={row.month}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.04 }}
                className="grid gap-2 py-5 sm:grid-cols-[240px_1fr]"
              >
                <p className="display text-lg font-bold text-apple">{row.month}</p>
                <p className="text-ink-soft">{row.work}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1240px] items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-28">
        <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="order-2 lg:order-1">
          <p className="label text-apple">How a box reaches you</p>
          <h2 className="display mt-3 text-4xl font-black lg:text-5xl">
            Picked, graded and packed by the family
          </h2>
          <div className="mt-6 space-y-4 text-ink-soft">
            <p>
              Orders are packed against the day&rsquo;s picking. Fruit comes off the tree, goes
              straight to the packhouse on the farm, and is graded by size and colour by hand —
              no wax, no dye, no cold-store holding.
            </p>
            <p>
              Boxes are lined with trays so the fruit does not bruise on the hill road, sealed, and
              handed to the transporter the same or next day. You get an order number and a
              WhatsApp line straight to us if anything looks wrong on arrival.
            </p>
            <p>
              We ship across Himachal and the neighbouring states. For wholesale lots, mandi
              enquiries or a standing weekly order through the season, talk to us directly.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/shop" className="btn btn-primary">
              See what&rsquo;s in season
            </Link>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn btn-ghost">
              WhatsApp {FARM.phoneDisplay}
            </a>
          </div>
        </motion.div>

        <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }} className="order-1 grid gap-4 lg:order-2">
          <div className="frame p-3">
            <img src="/images/farm-crates.jpg" alt="Apple crates at the farm" className="h-full w-full object-cover" />
          </div>
          <div className="frame p-3">
            <img src="/images/harvest-baskets.jpg" alt="Harvest baskets" className="h-full w-full object-cover" />
          </div>
        </motion.div>
      </section>

      <Reviews />
    </>
  );
}
