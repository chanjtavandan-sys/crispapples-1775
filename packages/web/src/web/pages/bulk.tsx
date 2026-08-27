import { useState } from "react";
import { motion } from "motion/react";
import { Check, Loader2 } from "lucide-react";
import { PageHero } from "../components/page-hero";
import { Punct } from "../components/punct";
import { useSendEnquiry } from "../queries/orders";
import { CALL_URL, FARM, WHATSAPP_URL } from "../lib/farm";

const TIERS = [
  {
    label: "10 – 40 cartons",
    who: "Fruit shops, housing societies, small retailers",
    terms: ["Standard 20 kg universal carton", "Delivery free to a single address", "Payment on dispatch"],
  },
  {
    label: "40 – 200 cartons",
    who: "Distributors, chains, wedding and event caterers",
    terms: ["Grade and size fixed in advance", "Booked against a picking window", "Part advance, balance on dispatch"],
    featured: true,
  },
  {
    label: "Full lot",
    who: "Traders buying a block off the trees",
    terms: ["Priced per bigha standing crop", "You may send your own grader", "Terms agreed on paper before picking"],
  },
];

export default function Bulk() {
  const send = useSendEnquiry();
  const [form, setForm] = useState({ name: "", phone: "", email: "", quantity: "", message: "" });
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const set =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const phone = form.phone.replace(/\D/g, "").slice(-10);
    if (form.name.trim().length < 2 || phone.length !== 10) {
      setError("Please give your name and a 10-digit phone number.");
      return;
    }
    try {
      await send.mutateAsync({
        name: form.name.trim(),
        phone,
        email: form.email.trim(),
        message: `[BULK ENQUIRY] Quantity: ${form.quantity || "not specified"}. ${form.message.trim()}`,
      });
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send. Please WhatsApp us instead.");
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Cartons, not boxes"
        title="Bulk & wholesale"
        intro="We sell part of the crop directly to shops, offices, caterers and distributors who would rather buy from the grower than from a mandi lot. Rates depend on grade, quantity and the picking window."
        image="/images/farm-crates.jpg"
      />

      <section className="mx-auto max-w-[1240px] px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid gap-px border border-ink/15 bg-ink/15 lg:grid-cols-3">
          {TIERS.map((t, i) => (
            <motion.div
              key={t.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className={`p-8 ${t.featured ? "bg-blush" : "bg-[#FFFDF8]"}`}
            >
              <p className="display text-2xl font-black">
                <Punct>{t.label}</Punct>
              </p>
              <p className="label mt-2 text-ink-soft">{t.who}</p>
              <ul className="mt-6 space-y-3 text-sm text-ink-soft">
                {t.terms.map((term) => (
                  <li key={term} className="flex gap-2">
                    <Check size={15} className="mt-0.5 shrink-0 text-apple" />
                    <span>{term}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 border border-ink/15 bg-paper-deep p-6 text-sm text-ink-soft lg:p-8">
          <p className="label text-apple">How rates work here</p>
          <p className="mt-3 max-w-3xl leading-relaxed">
            We do not publish a wholesale price list, because an honest one changes every week. Rate
            depends on the grade you want, the size band, whether you take a full picking or a
            selection, and what the market is doing that fortnight. Tell us the quantity and the
            window and you will get one number on the phone, not a negotiation.
          </p>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-paper-deep">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-6 py-16 lg:grid-cols-[1fr_1fr] lg:px-10 lg:py-24">
          <div>
            <p className="label text-apple">Send an enquiry</p>
            <h2 className="display mt-3 text-4xl font-black lg:text-5xl">Ask for a rate</h2>
            <p className="mt-4 max-w-lg text-ink-soft">
              {FARM.owner} handles wholesale himself. Enquiries sent before noon are usually answered
              the same day, unless picking is on — then it is the next morning.
            </p>
            <div className="mt-8 overflow-hidden border border-ink/15">
              <img
                src="/images/grading.jpg"
                alt="Grading table at the orchard"
                className="h-64 w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn btn-primary">
                WhatsApp instead
              </a>
              <a href={CALL_URL} className="btn btn-ghost">
                <Punct>{FARM.phoneDisplay}</Punct>
              </a>
            </div>
          </div>

          <div className="border border-ink/15 bg-[#FFFDF8] p-6 lg:p-8">
            {done ? (
              <div className="flex h-full flex-col items-start justify-center">
                <Check size={28} className="text-leaf" />
                <p className="display mt-4 text-3xl font-black">Enquiry received</p>
                <p className="mt-3 text-sm text-ink-soft">
                  It is with {FARM.owner} now. Expect a call on the number you gave us.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <label className="block">
                  <span className="label text-ink-soft">Your name / firm</span>
                  <input className="field mt-2" value={form.name} onChange={set("name")} />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="label text-ink-soft">Phone</span>
                    <input className="field mt-2" inputMode="numeric" value={form.phone} onChange={set("phone")} />
                  </label>
                  <label className="block">
                    <span className="label text-ink-soft">Email (optional)</span>
                    <input className="field mt-2" value={form.email} onChange={set("email")} />
                  </label>
                </div>
                <label className="block">
                  <span className="label text-ink-soft">Quantity</span>
                  <select className="field mt-2" value={form.quantity} onChange={set("quantity")}>
                    <option value="">Select a range</option>
                    {TIERS.map((t) => (
                      <option key={t.label} value={t.label}>
                        {t.label}
                      </option>
                    ))}
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </label>
                <label className="block">
                  <span className="label text-ink-soft">
                    Variety, grade, delivery city, when you need it
                  </span>
                  <textarea className="field mt-2 min-h-32" value={form.message} onChange={set("message")} />
                </label>
                {error && <p className="text-sm text-apple">{error}</p>}
                <button type="submit" className="btn btn-primary w-full" disabled={send.isPending}>
                  {send.isPending && <Loader2 size={16} className="animate-spin" />}
                  Send enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
