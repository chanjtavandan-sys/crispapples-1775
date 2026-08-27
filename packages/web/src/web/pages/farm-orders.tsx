import { useState } from "react";
import { Loader2, RefreshCw } from "lucide-react";
import { useFarmOrders, useSetOrderStatus } from "../queries/orders";
import { rupees } from "../lib/farm";
import { Punct } from "../components/punct";

const STATUSES = [
  "awaiting-payment",
  "placed",
  "packed",
  "dispatched",
  "delivered",
  "cancelled",
] as const;

const STORAGE_KEY = "crisp-apples-farm-pass";

export default function FarmOrders() {
  const [pass, setPass] = useState("");
  const [passcode, setPasscode] = useState(
    () => (typeof window === "undefined" ? "" : window.sessionStorage.getItem(STORAGE_KEY) ?? ""),
  );
  const { data: orders, isLoading, isError, error, refetch, isFetching } = useFarmOrders(passcode);
  const setStatus = useSetOrderStatus();

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    window.sessionStorage.setItem(STORAGE_KEY, pass.trim());
    setPasscode(pass.trim());
  };

  const logout = () => {
    window.sessionStorage.removeItem(STORAGE_KEY);
    setPasscode("");
    setPass("");
  };

  if (!passcode || isError) {
    return (
      <section className="mx-auto max-w-[460px] px-6 py-24 lg:px-10">
        <p className="label text-apple">Farm only</p>
        <h1 className="display mt-3 text-4xl font-black">Order book</h1>
        <p className="mt-4 text-sm text-ink-soft">
          Enter the farm passcode to see incoming orders, payment status and delivery addresses.
        </p>
        <form onSubmit={login} className="mt-8">
          <input
            className="field"
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            placeholder="Passcode"
          />
          {isError && passcode && (
            <p className="mt-3 text-sm text-apple-dark">
              {error instanceof Error ? error.message : "Wrong passcode"}
            </p>
          )}
          <button type="submit" className="btn btn-primary mt-4 w-full">
            Open order book
          </button>
        </form>
      </section>
    );
  }

  const totalValue = (orders ?? []).reduce((sum, o) => sum + o.total, 0);
  const open = (orders ?? []).filter((o) => !["delivered", "cancelled"].includes(o.status)).length;

  return (
    <section className="mx-auto max-w-[1240px] px-6 py-14 lg:px-10 lg:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label text-apple">Farm only</p>
          <h1 className="display mt-3 text-4xl font-black lg:text-5xl">Order book</h1>
          <p className="mt-3 text-sm text-ink-soft">
            {orders?.length ?? 0} orders · {open} still to send · {rupees(totalValue)} booked
          </p>
        </div>
        <div className="flex gap-3">
          <button type="button" className="btn btn-ghost !px-4 !py-2.5" onClick={() => refetch()}>
            <RefreshCw size={14} className={isFetching ? "animate-spin" : ""} /> Refresh
          </button>
          <button type="button" className="btn btn-ghost !px-4 !py-2.5" onClick={logout}>
            Lock
          </button>
        </div>
      </div>

      {isLoading && (
        <div className="flex items-center gap-3 py-20 text-ink-soft">
          <Loader2 size={18} className="animate-spin" /> Loading orders…
        </div>
      )}

      {!isLoading && (orders?.length ?? 0) === 0 && (
        <div className="frame mt-10 px-8 py-20 text-center">
          <p className="display text-2xl font-black">No orders yet</p>
          <p className="mt-3 text-ink-soft">They will show up here the moment somebody checks out.</p>
        </div>
      )}

      <div className="mt-10 space-y-5">
        {(orders ?? []).map((order) => (
          <article key={order.orderNo} className="border border-ink/15 bg-[#FFFDF8]">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 px-5 py-4">
              <div>
                <p className="display text-xl font-black">
                  <Punct>{order.orderNo}</Punct>
                </p>
                <p className="text-xs text-ink-soft">
                  {new Date(order.createdAt).toLocaleString("en-IN")} ·{" "}
                  {order.paymentMethod === "upi" ? "UPI" : "Cash on delivery"}
                  {order.paymentRef ? ` · ref ${order.paymentRef}` : ""}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="display text-2xl font-black text-apple">{rupees(order.total)}</span>
                <select
                  className="field !w-auto !py-2 text-sm"
                  value={order.status}
                  onChange={(e) =>
                    setStatus.mutate(
                      { passcode, orderNo: order.orderNo, status: e.target.value as (typeof STATUSES)[number] },
                      { onSuccess: () => refetch() },
                    )
                  }
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-6 px-5 py-4 lg:grid-cols-[1fr_1fr]">
              <div>
                <p className="label text-ink-soft">Items</p>
                <ul className="mt-2 space-y-1 text-sm">
                  {order.items.map((item, i) => (
                    <li key={i} className="flex justify-between gap-4">
                      <span>
                        {item.name} — {item.packLabel} × {item.qty}
                      </span>
                      <span className="text-ink-soft">{rupees(item.lineTotal)}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs text-ink-soft">
                  Subtotal {rupees(order.subtotal)} · Delivery{" "}
                  {order.shipping === 0 ? "free" : rupees(order.shipping)}
                </p>
              </div>
              <div>
                <p className="label text-ink-soft">Deliver to</p>
                <p className="mt-2 text-sm">
                  {order.customerName} · {order.phone}
                  {order.email ? ` · ${order.email}` : ""}
                  <br />
                  {order.address}
                  <br />
                  {order.city}, {order.state} {order.pincode}
                </p>
                {order.notes && <p className="mt-2 text-sm text-apple-dark">Note: {order.notes}</p>}
                <a
                  href={`https://wa.me/91${order.phone.replace(/\D/g, "").slice(-10)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost mt-3 !px-4 !py-2"
                >
                  WhatsApp customer
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
