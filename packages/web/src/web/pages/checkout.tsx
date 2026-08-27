import { useMemo, useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "motion/react";
import { Check, Loader2, Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "../components/cart";
import { usePlaceOrder } from "../queries/orders";
import { DELIVERY_STATES, FARM, WHATSAPP_URL, packWeight, rupees, shippingFor } from "../lib/farm";
import { Punct } from "../components/punct";

type Form = {
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  notes: string;
  paymentRef: string;
};

const EMPTY: Form = {
  customerName: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  state: "Himachal Pradesh",
  pincode: "",
  notes: "",
  paymentRef: "",
};

export default function Checkout() {
  const { lines, subtotal, setQty, remove, clear } = useCart();
  const [, navigate] = useLocation();
  const placeOrder = usePlaceOrder();
  const [form, setForm] = useState<Form>(EMPTY);
  const [payment, setPayment] = useState<"upi" | "cod">("upi");
  const [error, setError] = useState<string | null>(null);

  const shipping = useMemo(() => shippingFor(form.state, subtotal), [form.state, subtotal]);
  const total = subtotal + shipping;
  const totalWeight = lines.reduce((sum, l) => sum + l.packKg * l.qty, 0);

  const set = (key: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const valid =
    form.customerName.trim().length >= 2 &&
    /^\d{10}$/.test(form.phone.replace(/\D/g, "").slice(-10)) &&
    form.address.trim().length >= 6 &&
    form.city.trim().length >= 2 &&
    /^\d{6}$/.test(form.pincode.trim()) &&
    lines.length > 0;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!valid) {
      setError("Please fill in your name, 10-digit phone, address, city and 6-digit pincode.");
      return;
    }
    try {
      const result = await placeOrder.mutateAsync({
        customerName: form.customerName.trim(),
        phone: form.phone.replace(/\D/g, "").slice(-10),
        email: form.email.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        state: form.state,
        pincode: form.pincode.trim(),
        notes: form.notes.trim() || undefined,
        paymentMethod: payment,
        paymentRef: payment === "upi" ? form.paymentRef.trim() || undefined : undefined,
        items: lines.map((l) => ({ slug: l.slug, packKg: l.packKg, qty: l.qty })),
      });
      clear();
      navigate(`/order/${result.orderNo}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not place the order. Please try again.");
    }
  };

  if (lines.length === 0 && !placeOrder.isPending) {
    return (
      <div className="mx-auto max-w-[720px] px-6 py-32 text-center lg:px-10">
        <p className="label text-apple">Checkout</p>
        <h1 className="display mt-4 text-4xl font-black">Your basket is empty</h1>
        <p className="mt-4 text-ink-soft">
          Pick a box of apples first and it will show up here with the delivery cost.
        </p>
        <Link to="/shop" className="btn btn-primary mt-8">
          Browse the shop
        </Link>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-[1240px] px-6 py-14 lg:px-10 lg:py-20">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <p className="label text-apple">Checkout</p>
        <h1 className="display mt-3 text-5xl font-black lg:text-6xl">Send it to your door</h1>
        <p className="mt-4 max-w-xl text-ink-soft">
          We ship across Himachal and nearby states. Boxes are packed after the order is confirmed,
          so give us the address you will actually be at.
        </p>
      </motion.div>

      <form onSubmit={submit} className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-10">
          <div>
            <p className="label text-ink-soft">01 · Delivery details</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="block sm:col-span-2">
                <span className="label text-ink-soft">Full name *</span>
                <input className="field mt-2" value={form.customerName} onChange={set("customerName")} placeholder="Your name" />
              </label>
              <label className="block">
                <span className="label text-ink-soft">Phone *</span>
                <input className="field mt-2" value={form.phone} onChange={set("phone")} placeholder="10-digit mobile" inputMode="numeric" />
              </label>
              <label className="block">
                <span className="label text-ink-soft">Email (optional)</span>
                <input className="field mt-2" value={form.email} onChange={set("email")} placeholder="you@email.com" type="email" />
              </label>
              <label className="block sm:col-span-2">
                <span className="label text-ink-soft">Full address *</span>
                <textarea className="field mt-2" rows={3} value={form.address} onChange={set("address")} placeholder="House / street / landmark" />
              </label>
              <label className="block">
                <span className="label text-ink-soft">City / town *</span>
                <input className="field mt-2" value={form.city} onChange={set("city")} />
              </label>
              <label className="block">
                <span className="label text-ink-soft">State *</span>
                <select className="field mt-2" value={form.state} onChange={set("state")}>
                  {DELIVERY_STATES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="label text-ink-soft">Pincode *</span>
                <input className="field mt-2" value={form.pincode} onChange={set("pincode")} inputMode="numeric" maxLength={6} />
              </label>
              <label className="block sm:col-span-2">
                <span className="label text-ink-soft">Notes for the farm (optional)</span>
                <textarea className="field mt-2" rows={2} value={form.notes} onChange={set("notes")} placeholder="Preferred size, delivery date, gift note…" />
              </label>
            </div>
            <p className="mt-3 text-xs text-ink-soft">
              Shipping outside these states? {" "}
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="text-apple underline">
                Message us
              </a>{" "}
              and we will quote transport.
            </p>
          </div>

          <div>
            <p className="label text-ink-soft">02 · Payment</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {(
                [
                  { key: "upi", title: "UPI", text: `Pay ${rupees(total)} to ${FARM.phone} and note the reference` },
                  { key: "cod", title: "Cash on delivery", text: "Pay the transporter when the box reaches you" },
                ] as const
              ).map((option) => (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setPayment(option.key)}
                  className={`border px-5 py-4 text-left transition-colors ${
                    payment === option.key ? "border-apple bg-apple/8" : "border-ink/20 hover:border-apple"
                  }`}
                >
                  <span className="display flex items-center gap-2 text-lg font-bold">
                    {option.title}
                    {payment === option.key && <Check size={16} className="text-apple" />}
                  </span>
                  <span className="mt-1 block text-sm text-ink-soft">{option.text}</span>
                </button>
              ))}
            </div>

            {payment === "upi" && (
              <div className="mt-6 grid gap-6 border border-ink/15 bg-blush/45 p-6 sm:grid-cols-[180px_1fr]">
                <img
                  src="/images/upi-qr.png"
                  alt={`UPI QR code for ${FARM.phone}`}
                  className="w-full max-w-[180px] border border-ink/15 bg-white p-2"
                />
                <div>
                  <p className="display text-xl font-bold">Scan and pay {rupees(total)}</p>
                  <p className="mt-2 text-sm text-ink-soft">
                    Any UPI app — GPay, PhonePe, Paytm. Or send to the number directly:
                  </p>
                  <p className="display mt-2 text-2xl font-black text-apple">
                    <Punct>{FARM.phoneDisplay}</Punct>
                  </p>
                  <label className="mt-4 block">
                    <span className="label text-ink-soft">UPI reference / UTR (optional)</span>
                    <input className="field mt-2" value={form.paymentRef} onChange={set("paymentRef")} placeholder="12-digit UTR from your app" />
                  </label>
                  <p className="mt-3 text-xs text-ink-soft">
                    Place the order even if you pay after — we mark it awaiting payment and confirm on
                    WhatsApp once the money lands.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <aside className="h-fit border border-ink/15 bg-[#FFFDF8] lg:sticky lg:top-32">
          <div className="border-b border-ink/15 px-6 py-5">
            <p className="label text-ink-soft">Your order</p>
            <p className="display text-2xl font-black">
              {lines.length} line{lines.length === 1 ? "" : "s"} · {packWeight(totalWeight)}
            </p>
          </div>

          <div className="max-h-[340px] overflow-y-auto px-6">
            {lines.map((line) => (
              <div key={`${line.slug}-${line.packKg}`} className="flex gap-4 border-b border-ink/10 py-4">
                <img src={line.image} alt={line.name} className="h-20 w-16 border border-bark/35 object-cover" />
                <div className="flex-1">
                  <p className="display text-base font-bold leading-tight">{line.name}</p>
                  <p className="text-xs text-ink-soft">{line.packLabel}</p>
                  <div className="mt-2 flex items-center gap-3">
                    <div className="flex items-center border border-ink/20">
                      <button type="button" className="px-2 py-1.5 hover:text-apple" onClick={() => setQty(line.slug, line.packKg, line.qty - 1)} aria-label="Reduce">
                        <Minus size={13} />
                      </button>
                      <span className="w-7 text-center text-xs">{line.qty}</span>
                      <button type="button" className="px-2 py-1.5 hover:text-apple" onClick={() => setQty(line.slug, line.packKg, line.qty + 1)} aria-label="Increase">
                        <Plus size={13} />
                      </button>
                    </div>
                    <button type="button" className="text-ink-soft hover:text-apple" onClick={() => remove(line.slug, line.packKg)} aria-label="Remove">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <p className="text-sm font-medium">{rupees(line.unitPrice * line.qty)}</p>
              </div>
            ))}
          </div>

          <div className="space-y-2 px-6 py-5 text-sm">
            <div className="flex justify-between">
              <span className="text-ink-soft">Subtotal</span>
              <span>{rupees(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-soft">Delivery ({form.state})</span>
              <span>{shipping === 0 ? "Free" : rupees(shipping)}</span>
            </div>
            {shipping > 0 && (
              <p className="text-xs text-ink-soft">
                Add {rupees(3000 - subtotal)} more for free delivery.
              </p>
            )}
            <div className="flex items-end justify-between border-t border-ink/15 pt-3">
              <span className="label text-ink-soft">Total</span>
              <span className="display text-3xl font-black text-apple">{rupees(total)}</span>
            </div>
          </div>

          {error && (
            <p className="mx-6 mb-4 border border-apple/40 bg-apple/8 px-4 py-3 text-sm text-apple-dark">
              {error}
            </p>
          )}

          <div className="px-6 pb-6">
            <button type="submit" className="btn btn-primary w-full" disabled={placeOrder.isPending}>
              {placeOrder.isPending ? (
                <>
                  <Loader2 size={15} className="animate-spin" /> Placing order
                </>
              ) : payment === "upi" ? (
                "Confirm order"
              ) : (
                "Place COD order"
              )}
            </button>
            <p className="mt-3 text-center text-xs text-ink-soft">
              You will get an order number and we will call {form.phone || "your number"} to confirm the
              dispatch date.
            </p>
          </div>
        </aside>
      </form>
    </section>
  );
}
