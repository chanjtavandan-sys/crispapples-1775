import { Link } from "wouter";
import { motion } from "motion/react";
import { Gift, PenLine, Truck } from "lucide-react";
import { PageHero } from "../components/page-hero";
import { Punct } from "../components/punct";
import { CALL_URL, FARM, WHATSAPP_URL, rupees } from "../lib/farm";

const HAMPERS = [
  {
    name: "The Jubbal Box",
    price: 1450,
    weight: "5 kg",
    image: "/images/varieties/royal-delicious.jpg",
    contents: [
      "5 kg Royal Delicious, hand-picked top grade",
      "Moulded trays, no loose fruit",
      "Handwritten card with your message",
    ],
    note: "The simplest and the one people repeat.",
  },
  {
    name: "The Orchard Hamper",
    price: 2850,
    weight: "8 kg + dry fruit",
    image: "/images/apple-box.jpg",
    contents: [
      "4 kg Royal Delicious + 4 kg Red Fuji",
      "500 g Himalayan walnuts, in shell",
      "500 g unsulphured sun-dried apricots",
      "Handwritten card and jute tie",
    ],
    note: "Our most-sent Diwali box.",
    featured: true,
  },
  {
    name: "The Office Crate",
    price: 4600,
    weight: "20 kg",
    image: "/images/grading.jpg",
    contents: [
      "20 kg universal carton, mixed varieties",
      "Roughly 90–100 apples — a floor of 40 people",
      "Your company card printed on the lid slip",
    ],
    note: "Free delivery. Ships as one carton.",
  },
];

export default function Gifting() {
  return (
    <>
      <PageHero
        eyebrow="Send a box to someone"
        title="Gifting"
        intro="Every year around Diwali people send us a list of ten addresses and one message. We pack the boxes, write the cards by hand and send them out the same week. It is quietly the nicest part of the season."
        image="/images/apple-box.jpg"
      />

      <section className="mx-auto max-w-[1240px] px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-3">
          {HAMPERS.map((h, i) => (
            <motion.article
              key={h.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={`flex flex-col border bg-[#FFFDF8] ${h.featured ? "border-apple" : "border-ink/15"}`}
            >
              <div className="relative aspect-4/3 overflow-hidden bg-blush">
                <img src={h.image} alt={h.name} loading="lazy" className="h-full w-full object-cover" />
                {h.featured && (
                  <span className="label absolute left-3 top-3 bg-apple px-2 py-1 text-paper">
                    Most sent
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="display text-2xl font-black">{h.name}</p>
                <p className="label mt-1 text-ink-soft">{h.weight}</p>
                <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                  {h.contents.map((c) => (
                    <li key={c} className="flex gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 bg-apple" />
                      <span>
                        <Punct>{c}</Punct>
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs italic text-ink-soft">{h.note}</p>
                <div className="mt-auto flex items-end justify-between gap-3 pt-6">
                  <p className="display text-2xl font-black">{rupees(h.price)}</p>
                  <a
                    href={`${WHATSAPP_URL}?text=${encodeURIComponent(`Hello, I would like to send the ${h.name} as a gift.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    Send this
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="border-y border-ink/10 bg-paper-deep">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-6 py-16 md:grid-cols-3 lg:px-10 lg:py-20">
          {[
            {
              icon: PenLine,
              title: "Written, not printed",
              body: "Give us the message at checkout or on WhatsApp. Someone in the family writes it on the card. No sticker, no font.",
            },
            {
              icon: Gift,
              title: "No prices inside",
              body: "Gift boxes go out without any invoice or price slip. The receiver sees the fruit and your name, nothing else.",
            },
            {
              icon: Truck,
              title: "Many addresses, one order",
              body: `Send us the list on WhatsApp at ${FARM.phoneDisplay}. We keep it on paper, dispatch together and confirm each delivery back to you.`,
            },
          ].map((f) => (
            <div key={f.title}>
              <f.icon size={22} className="text-apple" />
              <p className="display mt-4 text-xl font-black">{f.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                <Punct>{f.body}</Punct>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-6 py-16 text-center lg:px-10 lg:py-20">
        <p className="display text-3xl font-black lg:text-4xl">Sending more than five boxes?</p>
        <p className="mx-auto mt-3 max-w-xl text-ink-soft">
          Corporate and festival lists get a rate and a dedicated dispatch day. Talk to {FARM.owner}
          directly.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/bulk" className="btn btn-primary">
            Bulk &amp; corporate
          </Link>
          <a href={CALL_URL} className="btn btn-ghost">
            <Punct>{FARM.phoneDisplay}</Punct>
          </a>
        </div>
      </section>
    </>
  );
}
