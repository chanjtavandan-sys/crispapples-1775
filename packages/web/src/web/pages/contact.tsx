import { useState } from "react";
import { motion } from "motion/react";
import { Check, Instagram, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { useSendEnquiry } from "../queries/orders";
import { CALL_URL, FARM, MAIL_URL, WHATSAPP_URL } from "../lib/farm";

export default function Contact() {
  const send = useSendEnquiry();
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const phone = form.phone.replace(/\D/g, "").slice(-10);
    if (form.name.trim().length < 2 || phone.length !== 10 || form.message.trim().length < 4) {
      setError("Please give your name, a 10-digit phone number and a short message.");
      return;
    }
    try {
      await send.mutateAsync({
        name: form.name.trim(),
        phone,
        email: form.email.trim(),
        message: form.message.trim(),
      });
      setDone(true);
      setForm({ name: "", phone: "", email: "", message: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send. Please WhatsApp us instead.");
    }
  };

  return (
    <>
      <section className="border-b border-ink/10 bg-paper-deep">
        <div className="mx-auto max-w-[1240px] px-6 py-16 lg:px-10 lg:py-20">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <p className="label text-apple">Talk to the farm</p>
            <h1 className="display mt-3 text-5xl font-black lg:text-7xl">Contact</h1>
            <p className="mt-5 max-w-2xl text-ink-soft">
              Bulk orders, wholesale rates, a specific grade, gifting for a whole office, or a
              standing weekly box through the season — write to us or just call. {FARM.owner} or
              family will answer.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1240px] gap-12 px-6 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:px-10 lg:py-24">
        <div className="space-y-8">
          <div className="border border-ink/15 bg-[#FFFDF8] p-6">
            <p className="label text-apple">Reach us</p>
            <ul className="mt-5 space-y-5 text-sm">
              <li className="flex gap-3">
                <Phone size={18} className="mt-0.5 shrink-0 text-apple" />
                <span>
                  <a href={CALL_URL} className="display text-xl font-bold hover:text-apple">
                    {FARM.phoneDisplay}
                  </a>
                  <br />
                  <span className="text-ink-soft">Call or WhatsApp, 8am – 9pm</span>
                </span>
              </li>
              <li className="flex gap-3">
                <Mail size={18} className="mt-0.5 shrink-0 text-apple" />
                <a href={MAIL_URL} className="break-all hover:text-apple">
                  {FARM.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Instagram size={18} className="mt-0.5 shrink-0 text-apple" />
                <span>{FARM.instagram}</span>
              </li>
              <li className="flex gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-apple" />
                <span>
                  {FARM.name}
                  <br />
                  Village {FARM.village}, Tehsil Jubbal
                  <br />
                  District {FARM.district}, {FARM.state} 171207
                </span>
              </li>
            </ul>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn btn-primary mt-6 w-full">
              Open WhatsApp
            </a>
          </div>

          <div className="frame p-3">
            <img src="/images/orchard-village.jpg" alt="Jubbal orchards" className="h-full w-full object-cover" />
          </div>
        </div>

        <div className="border border-ink/15 bg-blush/40 p-6 lg:p-10">
          {done ? (
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="py-10 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center bg-leaf text-paper">
                <Check size={26} />
              </div>
              <p className="display mt-6 text-3xl font-black">Message sent</p>
              <p className="mt-3 text-ink-soft">
                We have it. Expect a call or WhatsApp from {FARM.phoneDisplay} shortly.
              </p>
              <button type="button" className="btn btn-ghost mt-8" onClick={() => setDone(false)}>
                Send another
              </button>
            </motion.div>
          ) : (
            <form onSubmit={submit}>
              <p className="label text-apple">Write to us</p>
              <h2 className="display mt-3 text-3xl font-black lg:text-4xl">Tell us what you need</h2>

              <div className="mt-8 space-y-4">
                <label className="block">
                  <span className="label text-ink-soft">Your name *</span>
                  <input className="field mt-2" value={form.name} onChange={set("name")} />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="label text-ink-soft">Phone *</span>
                    <input className="field mt-2" value={form.phone} onChange={set("phone")} inputMode="numeric" placeholder="10-digit mobile" />
                  </label>
                  <label className="block">
                    <span className="label text-ink-soft">Email (optional)</span>
                    <input className="field mt-2" type="email" value={form.email} onChange={set("email")} />
                  </label>
                </div>
                <label className="block">
                  <span className="label text-ink-soft">Message *</span>
                  <textarea
                    className="field mt-2"
                    rows={6}
                    value={form.message}
                    onChange={set("message")}
                    placeholder="Quantity, variety, delivery city, dates…"
                  />
                </label>
              </div>

              {error && (
                <p className="mt-5 border border-apple/40 bg-apple/8 px-4 py-3 text-sm text-apple-dark">{error}</p>
              )}

              <button type="submit" className="btn btn-primary mt-6" disabled={send.isPending}>
                {send.isPending ? (
                  <>
                    <Loader2 size={15} className="animate-spin" /> Sending
                  </>
                ) : (
                  "Send message"
                )}
              </button>
              <p className="mt-4 text-xs text-ink-soft">
                Goes straight to {FARM.email} and the farm phone. We usually reply the same day.
              </p>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
