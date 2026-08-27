import { z } from "zod";
import { desc, eq } from "drizzle-orm";
import { ORPCError } from "@orpc/server";
import { base } from "../__core/app";
import { db } from "../database";
import * as schema from "../database/schema";
import { findProduct } from "../data/catalog";
import { notifyOrder, notifyEnquiry } from "../services/notify";

/** Delivery zones we ship to — Himachal and the neighbouring states. */
export const HOME_STATE = "Himachal Pradesh";
export const NEARBY_STATES = [
  "Punjab",
  "Haryana",
  "Chandigarh",
  "Delhi",
  "Uttarakhand",
  "Uttar Pradesh",
  "Rajasthan",
  "Jammu & Kashmir",
];

export function shippingFor(state: string, subtotal: number) {
  if (subtotal >= 3000) return 0;
  if (state === HOME_STATE) return 120;
  return 190;
}

const itemInput = z.object({
  slug: z.string(),
  packKg: z.number(),
  qty: z.number().int().min(1).max(50),
});

const orderInput = z.object({
  customerName: z.string().min(2),
  phone: z.string().min(10).max(15),
  email: z.string().email().optional().or(z.literal("")),
  address: z.string().min(6),
  city: z.string().min(2),
  state: z.string().min(2),
  pincode: z.string().min(6).max(6),
  notes: z.string().max(500).optional(),
  paymentMethod: z.enum(["upi", "cod"]),
  paymentRef: z.string().max(60).optional(),
  items: z.array(itemInput).min(1),
});

function orderNumber() {
  const d = new Date();
  const stamp = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `CA-${stamp}-${rand}`;
}

export const orders = {
  create: base.input(orderInput).handler(async ({ input }) => {
    const priced = input.items.map((item) => {
      const product = findProduct(item.slug);
      if (!product) throw new ORPCError("BAD_REQUEST", { message: `Unknown product ${item.slug}` });
      const pack = product.packs.find((p) => p.kg === item.packKg);
      if (!pack) throw new ORPCError("BAD_REQUEST", { message: `Unknown pack for ${product.name}` });
      return {
        slug: product.slug,
        name: product.name,
        packLabel: pack.label,
        packKg: pack.kg,
        qty: item.qty,
        unitPrice: pack.price,
        lineTotal: pack.price * item.qty,
      };
    });

    const subtotal = priced.reduce((sum, i) => sum + i.lineTotal, 0);
    const shipping = shippingFor(input.state, subtotal);
    const total = subtotal + shipping;
    const orderNo = orderNumber();

    const [row] = await db
      .insert(schema.orders)
      .values({
        orderNo,
        customerName: input.customerName,
        phone: input.phone,
        email: input.email || null,
        address: input.address,
        city: input.city,
        state: input.state,
        pincode: input.pincode,
        notes: input.notes || null,
        items: JSON.stringify(priced),
        subtotal,
        shipping,
        total,
        paymentMethod: input.paymentMethod,
        paymentRef: input.paymentRef || null,
        status: input.paymentMethod === "upi" ? "awaiting-payment" : "placed",
      })
      .returning();

    try {
      await notifyOrder({
        orderNo,
        customerName: input.customerName,
        phone: input.phone,
        email: input.email || null,
        address: input.address,
        city: input.city,
        state: input.state,
        pincode: input.pincode,
        notes: input.notes || null,
        paymentMethod: input.paymentMethod,
        subtotal,
        shipping,
        total,
        items: priced,
      });
    } catch (err) {
      console.error("order notification failed", err);
    }

    return { orderNo: row?.orderNo ?? orderNo, subtotal, shipping, total, items: priced };
  }),

  get: base.input(z.object({ orderNo: z.string() })).handler(async ({ input }) => {
    const [row] = await db
      .select()
      .from(schema.orders)
      .where(eq(schema.orders.orderNo, input.orderNo));
    if (!row) throw new ORPCError("NOT_FOUND", { message: "Order not found" });
    return {
      ...row,
      items: JSON.parse(row.items) as {
        name: string;
        packLabel: string;
        qty: number;
        unitPrice: number;
        lineTotal: number;
      }[],
    };
  }),

  /** Customer-facing tracking: order number + the phone the order was placed with. */
  track: base
    .input(z.object({ orderNo: z.string().trim().min(3), phone: z.string().trim().min(6) }))
    .handler(async ({ input }) => {
      const digits = (s: string) => s.replace(/\D/g, "").slice(-10);
      const [row] = await db
        .select()
        .from(schema.orders)
        .where(eq(schema.orders.orderNo, input.orderNo.trim().toUpperCase()));
      if (!row || digits(row.phone) !== digits(input.phone))
        throw new ORPCError("NOT_FOUND", {
          message: "No order found with that number and phone. Check both, or call the farm.",
        });
      return {
        orderNo: row.orderNo,
        status: row.status,
        name: row.customerName,
        city: row.city,
        state: row.state,
        total: row.total,
        paymentMethod: row.paymentMethod,
        createdAt: row.createdAt,
        items: JSON.parse(row.items) as {
          name: string;
          packLabel: string;
          qty: number;
          lineTotal: number;
        }[],
      };
    }),

  /** Simple passcode-gated list for the farm — set ORDERS_PASSCODE in .env. */
  list: base
    .input(z.object({ passcode: z.string() }))
    .handler(async ({ input }) => {
      const expected = process.env.ORDERS_PASSCODE ?? "jubbal8000";
      if (input.passcode !== expected)
        throw new ORPCError("UNAUTHORIZED", { message: "Wrong passcode" });
      const rows = await db
        .select()
        .from(schema.orders)
        .orderBy(desc(schema.orders.createdAt))
        .limit(200);
      return rows.map((row) => ({
        ...row,
        items: JSON.parse(row.items) as {
          name: string;
          packLabel: string;
          qty: number;
          lineTotal: number;
        }[],
      }));
    }),

  setStatus: base
    .input(
      z.object({
        passcode: z.string(),
        orderNo: z.string(),
        status: z.enum(["placed", "awaiting-payment", "packed", "dispatched", "delivered", "cancelled"]),
      }),
    )
    .handler(async ({ input }) => {
      const expected = process.env.ORDERS_PASSCODE ?? "jubbal8000";
      if (input.passcode !== expected)
        throw new ORPCError("UNAUTHORIZED", { message: "Wrong passcode" });
      await db
        .update(schema.orders)
        .set({ status: input.status })
        .where(eq(schema.orders.orderNo, input.orderNo));
      return { ok: true };
    }),
};

export const enquiries = {
  create: base
    .input(
      z.object({
        name: z.string().min(2),
        phone: z.string().min(10).max(15),
        email: z.string().email().optional().or(z.literal("")),
        message: z.string().min(4).max(1000),
      }),
    )
    .handler(async ({ input }) => {
      await db.insert(schema.enquiries).values({
        name: input.name,
        phone: input.phone,
        email: input.email || null,
        message: input.message,
      });
      try {
        await notifyEnquiry(input);
      } catch (err) {
        console.error("enquiry notification failed", err);
      }
      return { ok: true };
    }),
};
