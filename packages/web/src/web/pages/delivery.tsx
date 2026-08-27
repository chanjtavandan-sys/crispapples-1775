import { Link } from "wouter";
import { motion } from "motion/react";
import { Box, PackageCheck, Snowflake, Truck } from "lucide-react";
import { PageHero } from "../components/page-hero";
import { Punct } from "../components/punct";
import { DELIVERY_STATES, FARM, HOME_STATE, WHATSAPP_URL, rupees } from "../lib/farm";

const STEPS = [
  {
    icon: PackageCheck,
    title: "Picked",
    body: "Fruit is picked in the cool of the morning with the stalk left on and the calyx intact. Nothing is picked the day before and left standing in the sun.",
  },
  {
    icon: Box,
    title: "Graded and packed",
    body: "Sized on our own grading table, wiped, laid in moulded trays and closed into a 20 kg universal carton — 500 × 300 × 310 mm, the standard Himachal now uses.",
  },
  {
    icon: Truck,
    title: "Down the hill",
    body: "Cartons leave the farm gate the same evening and go by road through Jubbal to the transport hub. Your order number travels on the box.",
  },
  {
    icon: Snowflake,
    title: "At your door",
    body: "2–4 days for Himachal and the nearby plains. You get a call before the delivery attempt, and a WhatsApp from us when it is handed over.",
  },
];

const ZONES = [
  {
    zone: "Himachal Pradesh",
    days: "1–2 days",
    fee: 120,
    note: "Shimla, Solan, Sirmaur, Kullu, Mandi and the rest of the state.",
  },
  {
    zone: "Nearby states",
    days: "2–4 days",
    fee: 190,
    note: DELIVERY_STATES.filter((s) => s !== HOME_STATE).join(", ") + ".",
  },
];

export default function Delivery() {
  return (
    <>
      <PageHero
        eyebrow="How the box reaches you"
        title="Delivery"
        intro="An apple is a perishable thing that has to come down a mountain. Here is exactly what happens between the tree and your kitchen, and what it costs."
        image="/images/farm-crates.jpg"
      />

      <section className="mx-auto max-w-[1240px] px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid gap-px border border-ink/15 bg-ink/15 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="bg-[#FFFDF8] p-7"
            >
              <div className="flex items-center gap-3">
                <step.icon size={20} className="text-apple" />
                <span className="label text-ink-soft">Step {i + 1}</span>
              </div>
              <p className="display mt-4 text-2xl font-black">{step.title}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                <Punct>{step.body}</Punct>
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="border-y border-ink/10 bg-paper-deep">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-6 py-16 lg:grid-cols-[1fr_0.8fr] lg:px-10 lg:py-24">
          <div>
            <p className="label text-apple">What it costs</p>
            <h2 className="display mt-3 text-4xl font-black lg:text-5xl">Where we send</h2>
            <p className="mt-4 max-w-xl text-ink-soft">
              We deliver where fresh fruit still arrives in a state we would be happy to eat
              ourselves. That is Himachal and the states around it. Anywhere further, call us first
              and we will tell you the truth about it.
            </p>

            <div className="mt-8 border border-ink/15 bg-[#FFFDF8]">
              {ZONES.map((z) => (
                <div key={z.zone} className="border-b border-ink/12 p-6 last:border-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <p className="display text-2xl font-black">{z.zone}</p>
                    <p className="display text-xl font-black text-apple">{rupees(z.fee)}</p>
                  </div>
                  <p className="label mt-2 text-ink-soft">
                    <Punct>{z.days}</Punct>
                  </p>
                  <p className="mt-2 text-sm text-ink-soft">{z.note}</p>
                </div>
              ))}
              <div className="bg-leaf p-5 text-center">
                <p className="label text-paper">Free delivery on every order above ₹3,000</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="overflow-hidden border border-ink/15">
              <img
                src="/images/packing.jpg"
                alt="Packing shed at the orchard"
                className="h-72 w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="frame border border-ink/15 bg-[#FFFDF8] p-6">
              <p className="label text-apple">If something goes wrong</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                Photograph the carton and the fruit before you unpack it fully and send them to us
                on WhatsApp the same day. We replace or refund the damaged portion — no forms, no
                arguing. This has happened a handful of times and it was settled each time within a
                day.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn btn-primary">
                  <Punct>{`WhatsApp ${FARM.phoneDisplay}`}</Punct>
                </a>
                <Link to="/track" className="btn btn-ghost">
                  Track an order
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
