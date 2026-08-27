import { Link, useParams } from "wouter";
import { motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { useOrder } from "../queries/orders";
import { CALL_URL, FARM, WHATSAPP_URL, rupees } from "../lib/farm";
import { Punct } from "../components/punct";

const STATUS_TEXT: Record<string, string> = {
  "awaiting-payment": "Awaiting payment",
  placed: "Order placed",
  packed: "Packed at the farm",
  dispatched: "Dispatched",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export default function OrderPage() {
  const { orderNo = "" } = useParams<{ orderNo: string }>();
  const { data: order, isLoading, isError } = useOrder(orderNo);
  const [copied, setCopied] = useState(false);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-[820px] animate-pulse px-6 py-24 lg:px-10">
        <div className="h-4 w-32 bg-blush/70" />
        <div className="mt-5 h-12 w-2/3 bg-blush/70" />
        <div className="mt-8 h-48 w-full bg-blush/50" />
      </div>
    );
  }

  if (isError || !order) {
    return (
      <div className="mx-auto max-w-[720px] px-6 py-32 text-center lg:px-10">
        <p className="label text-apple">Order</p>
        <h1 className="display mt-4 text-4xl font-black">We can&rsquo;t find that order</h1>
        <p className="mt-4 text-ink-soft">
          Check the order number, or message us on WhatsApp and we will look it up.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn btn-primary">
            WhatsApp the farm
          </a>
          <Link to="/shop" className="btn btn-ghost">
            Back to the shop
          </Link>
        </div>
      </div>
    );
  }

  const waMessage = `${WHATSAPP_URL}?text=${encodeURIComponent(
    `Hello CRISP APPLE'S, this is about my order ${order.orderNo} (${rupees(order.total)}).`,
  )}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(order.orderNo);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="mx-auto max-w-[860px] px-6 py-16 lg:px-10 lg:py-24">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
        <div className="flex h-14 w-14 items-center justify-center bg-leaf text-paper">
          <Check size={26} />
        </div>
        <p className="label mt-6 text-apple">Order received</p>
        <h1 className="display mt-3 text-4xl font-black lg:text-6xl">
          Thank you, {order.customerName.split(" ")[0]}
        </h1>
        <p className="mt-4 text-ink-soft">
          We have your order at the farm. {order.paymentMethod === "upi"
            ? `Once your UPI payment to ${FARM.phone} shows up we will confirm and start packing.`
            : "We will call to confirm the delivery date, and you pay cash when the box arrives."}
        </p>
      </motion.div>

      <div className="mt-10 border border-ink/15 bg-[#FFFDF8]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 px-6 py-5">
          <div>
            <p className="label text-ink-soft">Order number</p>
            <p className="display text-2xl font-black">
              <Punct>{order.orderNo}</Punct>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="label border border-leaf/50 bg-leaf/10 px-3 py-1.5 text-leaf">
              {STATUS_TEXT[order.status] ?? order.status}
            </span>
            <button type="button" onClick={copy} className="btn btn-ghost !px-3 !py-2" aria-label="Copy order number">
              {copied ? <Check size={14} /> : <Copy size={14} />}
            </button>
          </div>
        </div>

        <div className="divide-y divide-ink/10 px-6">
          {order.items.map((item, i) => (
            <div key={`${item.name}-${i}`} className="flex items-center justify-between gap-4 py-4">
              <div>
                <p className="display text-base font-bold">{item.name}</p>
                <p className="text-xs text-ink-soft">
                  {item.packLabel} × {item.qty}
                </p>
              </div>
              <p className="text-sm font-medium">{rupees(item.lineTotal)}</p>
            </div>
          ))}
        </div>

        <div className="space-y-2 border-t border-ink/15 px-6 py-5 text-sm">
          <div className="flex justify-between">
            <span className="text-ink-soft">Subtotal</span>
            <span>{rupees(order.subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-ink-soft">Delivery</span>
            <span>{order.shipping === 0 ? "Free" : rupees(order.shipping)}</span>
          </div>
          <div className="flex items-end justify-between border-t border-ink/15 pt-3">
            <span className="label text-ink-soft">
              Total · {order.paymentMethod === "upi" ? "UPI" : "Cash on delivery"}
            </span>
            <span className="display text-3xl font-black text-apple">{rupees(order.total)}</span>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="border border-ink/15 p-6">
          <p className="label text-ink-soft">Delivering to</p>
          <p className="mt-3 text-sm">
            {order.customerName}
            <br />
            {order.address}
            <br />
            {order.city}, {order.state} {order.pincode}
            <br />
            {order.phone}
          </p>
        </div>
        <div className="border border-ink/15 bg-blush/45 p-6">
          <p className="label text-ink-soft">Need to change something?</p>
          <p className="mt-3 text-sm text-ink-soft">
            Quote your order number and we will sort it — variety swap, extra box, different date.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={waMessage} target="_blank" rel="noreferrer" className="btn btn-primary !px-4 !py-2.5">
              WhatsApp us
            </a>
            <a href={CALL_URL} className="btn btn-ghost !px-4 !py-2.5">
              Call the farm
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <Link to="/shop" className="btn btn-ghost">
          Keep shopping
        </Link>
      </div>
    </section>
  );
}
