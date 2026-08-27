import { Link } from "wouter";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "./cart";
import { rupees } from "../lib/farm";

export function CartDrawer() {
  const { lines, open, setOpen, setQty, remove, subtotal, count } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-ink/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-[430px] flex-col bg-paper"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-ink/15 px-6 py-5">
              <div>
                <p className="label text-ink-soft">Your basket</p>
                <p className="display text-2xl font-black">{count} item{count === 1 ? "" : "s"}</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close basket">
                <X size={22} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6">
              {lines.length === 0 && (
                <div className="py-20 text-center">
                  <p className="display text-xl">Nothing picked yet</p>
                  <p className="mt-2 text-sm text-ink-soft">
                    Add a box of apples and it will show up here.
                  </p>
                  <Link to="/shop" onClick={() => setOpen(false)} className="btn btn-primary mt-6">
                    Browse varieties
                  </Link>
                </div>
              )}

              {lines.map((line) => (
                <div
                  key={`${line.slug}-${line.packKg}`}
                  className="flex gap-4 border-b border-ink/10 py-5"
                >
                  <img
                    src={line.image}
                    alt={line.name}
                    className="h-24 w-20 border border-bark/40 object-cover"
                  />
                  <div className="flex-1">
                    <p className="display text-base font-bold">{line.name}</p>
                    <p className="text-xs text-ink-soft">
                      {line.packLabel}
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center border border-ink/25">
                        <button
                          type="button"
                          className="px-2 py-1 hover:bg-blush"
                          onClick={() => setQty(line.slug, line.packKg, line.qty - 1)}
                          aria-label="Decrease"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="min-w-8 text-center text-sm">{line.qty}</span>
                        <button
                          type="button"
                          className="px-2 py-1 hover:bg-blush"
                          onClick={() => setQty(line.slug, line.packKg, line.qty + 1)}
                          aria-label="Increase"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="display text-base font-bold">
                          {rupees(line.unitPrice * line.qty)}
                        </span>
                        <button
                          type="button"
                          onClick={() => remove(line.slug, line.packKg)}
                          className="text-ink-soft hover:text-apple"
                          aria-label="Remove"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-ink/15 bg-blush/50 px-6 pt-5 pb-20">
                <div className="flex items-baseline justify-between">
                  <span className="label text-ink-soft">Subtotal</span>
                  <span className="display text-3xl font-black">{rupees(subtotal)}</span>
                </div>
                <p className="mt-1 text-xs text-ink-soft">
                  Delivery calculated at checkout · free above ₹3,000
                </p>
                <Link
                  to="/checkout"
                  onClick={() => setOpen(false)}
                  className="btn btn-primary mt-4 w-full"
                >
                  Checkout
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
