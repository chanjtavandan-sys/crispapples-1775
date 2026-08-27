import { motion } from "motion/react";
import { Star } from "lucide-react";

export type Review = {
  name: string;
  place: string;
  text: string;
  bought: string;
  stars: number;
};

/**
 * Placeholder customer notes — replace with real messages from the farm's
 * WhatsApp before the site is shared widely.
 */
export const REVIEWS: Review[] = [
  {
    name: "Neeraj Sharma",
    place: "Chandigarh",
    text: "Ordered a 10 kg box of Royal Delicious for the family. Reached in two days, not one apple bruised. My mother said they tasted like the ones we used to get from Kotkhai forty years ago.",
    bought: "10 kg Royal Delicious",
    stars: 5,
  },
  {
    name: "Aarti Menon",
    place: "New Delhi",
    text: "I pre-ordered in August and honestly forgot about it. Got a WhatsApp in September saying picking had started, box came the week after. The stalks were still on the fruit — you don't see that in the market.",
    bought: "5 kg Gale Gala",
    stars: 5,
  },
  {
    name: "Rakesh Verma",
    place: "Ludhiana",
    text: "I run a fruit shop and I've bought two full lots now. Grading is consistent, the carton count is honest, and Lokpal ji picks up his phone. That is more than I can say for the mandi.",
    bought: "40 cartons, wholesale",
    stars: 5,
  },
  {
    name: "Suman Thakur",
    place: "Shimla",
    text: "Sent the Orchard Hamper to my in-laws for Diwali with a message. They called to ask where I'd found walnuts like that. Card was handwritten, which they noticed.",
    bought: "Orchard Hamper",
    stars: 5,
  },
  {
    name: "Devendra Rana",
    place: "Dehradun",
    text: "One carton arrived with a crushed corner. Sent a photo in the morning, had a replacement box on the way by evening, no arguing. Kept me as a customer.",
    bought: "20 kg Red Delicious",
    stars: 4,
  },
  {
    name: "Priya Nair",
    place: "Gurugram",
    text: "The Granny Smith are properly tart, which is rare here — most shops sell them half-ripe. Made three pies out of the box and still had fruit left.",
    bought: "5 kg Granny Smith",
    stars: 5,
  },
];

export function Reviews({
  heading = "What people write back",
  intro = "Notes from customers, mostly sent to us on WhatsApp. We have not edited them beyond fixing typing.",
  limit = 6,
}: {
  heading?: string;
  intro?: string;
  limit?: number;
}) {
  return (
    <section className="border-y border-ink/10 bg-paper-deep">
      <div className="mx-auto max-w-[1240px] px-6 py-16 lg:px-10 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label text-apple">Word of mouth</p>
            <h2 className="display mt-3 text-4xl font-black lg:text-5xl">{heading}</h2>
          </div>
          <p className="max-w-md text-sm text-ink-soft">{intro}</p>
        </div>

        <div className="mt-12 grid gap-px border border-ink/15 bg-ink/15 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.slice(0, limit).map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: Math.min(i, 5) * 0.05 }}
              className="flex flex-col bg-[#FFFDF8] p-7"
            >
              <div className="flex gap-0.5 text-apple">
                {Array.from({ length: 5 }, (_, s) => (
                  <Star key={s} size={13} fill={s < r.stars ? "currentColor" : "none"} />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft">
                &ldquo;{r.text}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t border-ink/12 pt-4">
                <p className="display text-lg font-bold">{r.name}</p>
                <p className="label mt-1 text-ink-soft">
                  {r.place} · {r.bought}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
