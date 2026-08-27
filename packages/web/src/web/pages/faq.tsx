import { useState } from "react";
import { Link } from "wouter";
import { Minus, Plus } from "lucide-react";
import { PageHero } from "../components/page-hero";
import { CALL_URL, FARM, WHATSAPP_URL } from "../lib/farm";
import { Punct } from "../components/punct";

type Q = { q: string; a: string };

const GROUPS: { title: string; items: Q[] }[] = [
  {
    title: "The fruit",
    items: [
      {
        q: "Where exactly is the orchard?",
        a: `Tehsil Jubbal in Shimla district, Himachal Pradesh — about 90 km from Shimla town on the road towards Rohru. Our blocks sit between ${FARM.altitude}. The height is the whole point: cold nights in September are what put the deep stripe and the sugar into a Delicious apple.`,
      },
      {
        q: "Are these the same apples that go to the mandi?",
        a: "They come off the same trees, but not the same boxes. Mandi lots are packed for volume and handled four or five times before they reach a shop. Your box is picked, graded on our own table and closed the same day, then handed straight to transport. Nothing is re-opened on the way.",
      },
      {
        q: "Why do apples from the same variety look different from each other?",
        a: "Because they are not waxed, polished or colour-sorted by a machine. Fruit on the sunny side of a tree colours darker; fruit inside the canopy stays lighter. A little russeting near the stem is normal on Delicious strains and does not change the taste.",
      },
      {
        q: "Do you use chemicals?",
        a: "We spray to a schedule the horticulture department recommends for the belt — mostly against scab and mites — and we stop well before the pre-harvest interval. We are not certified organic and we would rather say that plainly than print a leaf on the box.",
      },
      {
        q: "What is the anti-hail net for?",
        a: "Hail in May and June can strip a season in ten minutes. Nets go up after petal fall, once the bees have finished, so pollination is never blocked. It means fewer scarred apples and it is the single reason we can promise you clean fruit.",
      },
    ],
  },
  {
    title: "Ordering",
    items: [
      {
        q: "What does 'pre-order' mean on a variety?",
        a: "That fruit is still on the tree. You reserve a box now, we pack and dispatch in the order the reservations came in as soon as that block is picked. You are not charged anything extra and you can cancel any time before dispatch.",
      },
      {
        q: "What is the minimum order?",
        a: "One 5 kg box. Most families order 10 kg, which lasts a household of four about two to three weeks. Shops and offices usually take the 20 kg universal carton.",
      },
      {
        q: "Can I mix varieties in one box?",
        a: `Yes, in the 10 kg and 20 kg sizes. Order the boxes separately on the site and put a note in the order, or WhatsApp us on ${FARM.phoneDisplay} and we will build it by hand.`,
      },
      {
        q: "How do I pay?",
        a: "UPI to the number on the checkout page, or cash on delivery. We do not run a card gateway — a family orchard does not need one, and we would rather the money went into the box than into a payment fee.",
      },
      {
        q: "Do you give a bill?",
        a: "Yes. Every order has an order number and an itemised summary on its confirmation page, and we can send a printed slip inside the carton if you ask for one.",
      },
    ],
  },
  {
    title: "Delivery and condition",
    items: [
      {
        q: "How is the fruit packed?",
        a: "Apples go into moulded trays inside a 20 kg universal corrugated carton — the standard Himachal moved to, replacing the old telescopic box. Smaller sizes use the same trays in a shorter carton. Trays stop the fruit rubbing, which is what actually causes bruising in transit.",
      },
      {
        q: "What if a box arrives damaged?",
        a: "Take photos of the outer carton and of the fruit before you unpack everything, and send them on WhatsApp the same day. We replace or refund the damaged portion. This is not a form you have to fight — it is a phone call.",
      },
      {
        q: "How long will the apples keep?",
        a: "In a cool room, 10 to 14 days for Gala, three weeks or more for the Delicious group, and longest of all for Fuji and Granny Smith. In a fridge drawer, roughly double that. Keep them away from bananas.",
      },
      {
        q: "Do you deliver outside North India?",
        a: `Not by default — surface transport past two days is unkind to fresh fruit. If you are elsewhere, call ${FARM.phoneDisplay} and we will tell you honestly whether the box will arrive in a state we would be happy with.`,
      },
    ],
  },
];

function Item({ item, open, onToggle }: { item: Q; open: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-ink/12">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-start justify-between gap-6 py-5 text-left"
      >
        <span className="display text-lg font-bold leading-snug lg:text-xl">{item.q}</span>
        <span className="mt-1 shrink-0 text-apple">{open ? <Minus size={18} /> : <Plus size={18} />}</span>
      </button>
      {open && (
        <p className="pb-6 pr-10 text-sm leading-relaxed text-ink-soft">
          <Punct>{item.a}</Punct>
        </p>
      )}
    </div>
  );
}

export default function Faq() {
  const [open, setOpen] = useState<string | null>(GROUPS[0]!.items[0]!.q);

  return (
    <>
      <PageHero
        eyebrow="Before you order"
        title="Questions"
        intro="Everything people actually ask us on the phone, written down so you do not have to call. If your question is not here, it probably deserves a call anyway."
        image="/images/grading.jpg"
      />

      <section className="mx-auto max-w-[1240px] px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-[0.35fr_0.65fr]">
          <div className="lg:sticky lg:top-40 lg:self-start">
            <div className="frame border border-ink/15 bg-[#FFFDF8] p-6">
              <p className="label text-apple">Still stuck?</p>
              <p className="mt-3 text-sm text-ink-soft">
                {FARM.owner} or one of the family picks up the phone between 7 am and 9 pm, harvest
                or no harvest.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn btn-primary">
                  WhatsApp the farm
                </a>
                <a href={CALL_URL} className="btn btn-ghost">
                  <Punct>{FARM.phoneDisplay}</Punct>
                </a>
                <Link to="/delivery" className="label text-ink-soft underline hover:text-apple">
                  Delivery &amp; packing details
                </Link>
              </div>
            </div>
          </div>

          <div className="space-y-14">
            {GROUPS.map((group) => (
              <div key={group.title}>
                <p className="label text-apple">{group.title}</p>
                <div className="mt-4 border-t border-ink/12">
                  {group.items.map((item) => (
                    <Item
                      key={item.q}
                      item={item}
                      open={open === item.q}
                      onToggle={() => setOpen(open === item.q ? null : item.q)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
