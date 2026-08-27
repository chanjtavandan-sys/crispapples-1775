import { useState } from "react";
import { Link } from "wouter";
import { Check, Loader2, Search } from "lucide-react";
import { PageHero } from "../components/page-hero";
import { Punct } from "../components/punct";
import { useTrackOrder } from "../queries/orders";
import { CALL_URL, FARM, WHATSAPP_URL, rupees } from "../lib/farm";

const STAGES = [
  { key: "placed", label: "Order received", note: "We have your order and the farm has been told." },
  {
    key: "awaiting-payment",
    label: "Awaiting payment",
    note: "Send the UPI amount, or ignore this if you chose cash on delivery.",
  },
  { key: "packed", label: "Picked & packed", note: "Graded, trayed and closed into the carton." },
  { key: "dispatched", label: "Dispatched", note: "Left the farm gate and is on the road." },
  { key: "delivered", label: "Delivered", note: "Handed over. Keep them somewhere cool." },
];

export default function Track() {
  const track = useTrackOrder();
  const [orderNo, setOrderNo] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const result = track.data;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (orderNo.trim().length < 3 || phone.replace(/\D/g, "").length < 10) {
      setError("Enter your order number and the 10-digit phone you ordered with.");
      return;
    }
    try {
      await track.mutateAsync({ orderNo: orderNo.trim(), phone: phone.trim() });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not find that order.");
    }
  };

  const cancelled = result?.status === "cancelled";
  const activeIndex = result ? STAGES.findIndex((s) => s.key === result.status) : -1;

  return (
    <>
      <PageHero
        eyebrow="Where is my box"
        title="Track order"
        intro="Put in the order number from your confirmation and the phone number you ordered with. If anything looks wrong, call the farm — we know every box that left."
        image="/images/apple-box.jpg"
      />

      <section className="mx-auto max-w-[900px] px-6 py-16 lg:px-10 lg:py-24">
        <form onSubmit={submit} className="border border-ink/15 bg-[#FFFDF8] p-6 lg:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="label text-ink-soft">Order number</span>
              <input
                className="field mt-2"
                placeholder="CA-2026-0142"
                value={orderNo}
                onChange={(e) => setOrderNo(e.target.value.toUpperCase())}
              />
            </label>
            <label className="block">
              <span className="label text-ink-soft">Phone used for the order</span>
              <input
                className="field mt-2"
                placeholder="98xxxxxxxx"
                inputMode="numeric"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </label>
          </div>
          {error && <p className="mt-4 text-sm text-apple">{error}</p>}
          <button type="submit" className="btn btn-primary mt-6" disabled={track.isPending}>
            {track.isPending ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
            Find my order
          </button>
        </form>

        {result && (
          <div className="mt-10 border border-ink/15 bg-[#FFFDF8]">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-ink/12 p-6">
              <div>
                <p className="label text-apple">Order</p>
                <p className="display text-3xl font-black">
                  <Punct>{result.orderNo}</Punct>
                </p>
                <p className="mt-1 text-sm text-ink-soft">
                  {result.name} · {result.city}, {result.state}
                </p>
              </div>
              <div className="text-right">
                <p className="display text-2xl font-black">{rupees(result.total)}</p>
                <p className="label text-ink-soft">
                  {result.paymentMethod === "cod" ? "Cash on delivery" : "UPI"}
                </p>
              </div>
            </div>

            {cancelled ? (
              <p className="p-6 text-sm text-apple">
                This order was cancelled. If that is a mistake, call {FARM.phoneDisplay}.
              </p>
            ) : (
              <ol className="p-6">
                {STAGES.map((stage, i) => {
                  const done = i <= activeIndex;
                  const current = i === activeIndex;
                  return (
                    <li key={stage.key} className="flex gap-4 pb-6 last:pb-0">
                      <div className="flex flex-col items-center">
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center border ${
                            done ? "border-leaf bg-leaf text-paper" : "border-ink/25 text-ink/30"
                          }`}
                        >
                          {done ? <Check size={14} /> : <span className="text-[11px]">{i + 1}</span>}
                        </span>
                        {i < STAGES.length - 1 && (
                          <span className={`w-px flex-1 ${done ? "bg-leaf" : "bg-ink/15"}`} />
                        )}
                      </div>
                      <div className="pb-1">
                        <p
                          className={`display text-lg font-bold ${current ? "text-apple" : done ? "" : "text-ink/40"}`}
                        >
                          {stage.label}
                        </p>
                        <p className="mt-1 text-sm text-ink-soft">{stage.note}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}

            <div className="border-t border-ink/12 p-6">
              <p className="label text-ink-soft">In this order</p>
              <ul className="mt-3 space-y-2 text-sm">
                {result.items.map((item, i) => (
                  <li key={i} className="flex justify-between gap-4">
                    <span>
                      {item.name} · {item.packLabel} × {item.qty}
                    </span>
                    <span className="shrink-0">{rupees(item.lineTotal)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn btn-primary">
                  Ask about this order
                </a>
                <a href={CALL_URL} className="btn btn-ghost">
                  Call the farm
                </a>
              </div>
            </div>
          </div>
        )}

        <p className="mt-8 text-sm text-ink-soft">
          Lost your order number? WhatsApp the phone you ordered with to {FARM.phoneDisplay} and we
          will look it up. Or{" "}
          <Link to="/shop" className="text-apple underline">
            start a new box
          </Link>
          .
        </p>
      </section>
    </>
  );
}
