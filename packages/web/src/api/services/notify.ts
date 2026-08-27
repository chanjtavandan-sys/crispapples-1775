/**
 * Order notifications.
 *
 * Emails are sent only when RESEND_API_KEY is present in the root .env.
 * Without a key the order is still saved and visible on /farm-orders — nothing breaks.
 */

const STORE_EMAIL = "crispapples.jubbal@gmail.com";
const FROM = process.env.ORDER_EMAIL_FROM ?? "CRISP APPLE'S <onboarding@resend.dev>";

type MailInput = {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
};

async function send({ to, subject, html, replyTo }: MailInput) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { skipped: true as const };

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: FROM,
      to: Array.isArray(to) ? to : [to],
      subject,
      html,
      reply_to: replyTo,
    }),
  });

  if (!res.ok) {
    console.error("email failed", res.status, await res.text());
    return { skipped: false as const, ok: false as const };
  }
  return { skipped: false as const, ok: true as const };
}

export type OrderMail = {
  orderNo: string;
  customerName: string;
  phone: string;
  email?: string | null;
  address: string;
  city: string;
  state: string;
  pincode: string;
  notes?: string | null;
  paymentMethod: string;
  subtotal: number;
  shipping: number;
  total: number;
  items: { name: string; packLabel: string; qty: number; lineTotal: number }[];
};

function rows(order: OrderMail) {
  return order.items
    .map(
      (i) =>
        `<tr><td style="padding:6px 0">${i.name} — ${i.packLabel} × ${i.qty}</td><td align="right">₹${i.lineTotal}</td></tr>`,
    )
    .join("");
}

function body(order: OrderMail, forCustomer: boolean) {
  return `
  <div style="font-family:Helvetica,Arial,sans-serif;color:#1B1310;max-width:560px">
    <p style="letter-spacing:.2em;font-size:11px;color:#B01427;margin:0 0 4px">CRISP APPLE'S · JUBBAL, SHIMLA</p>
    <h2 style="margin:0 0 16px">${forCustomer ? "Thank you for your order" : "New order received"}</h2>
    <p style="margin:0 0 16px">Order <strong>${order.orderNo}</strong></p>
    <table width="100%" style="border-top:1px solid #ddd;border-bottom:1px solid #ddd;padding:8px 0;font-size:14px">
      ${rows(order)}
    </table>
    <p style="font-size:14px">Subtotal ₹${order.subtotal} · Delivery ₹${order.shipping}<br/>
    <strong style="font-size:18px">Total ₹${order.total}</strong></p>
    <p style="font-size:14px">Payment: <strong>${order.paymentMethod === "upi" ? "UPI to 8278705799" : "Cash on delivery"}</strong></p>
    <p style="font-size:14px">${order.customerName}<br/>${order.phone}<br/>${order.address}, ${order.city}, ${order.state} — ${order.pincode}</p>
    ${order.notes ? `<p style="font-size:14px">Note: ${order.notes}</p>` : ""}
    <p style="font-size:13px;color:#5C4C44">Questions? Call or WhatsApp 8278705799 · ${STORE_EMAIL}</p>
  </div>`;
}

export async function notifyOrder(order: OrderMail) {
  await send({
    to: STORE_EMAIL,
    subject: `New order ${order.orderNo} — ₹${order.total}`,
    html: body(order, false),
    replyTo: order.email ?? undefined,
  });
  if (order.email) {
    await send({
      to: order.email,
      subject: `CRISP APPLE'S — order ${order.orderNo} confirmed`,
      html: body(order, true),
      replyTo: STORE_EMAIL,
    });
  }
}

export async function notifyEnquiry(e: {
  name: string;
  phone: string;
  email?: string | null;
  message: string;
}) {
  await send({
    to: STORE_EMAIL,
    subject: `Website enquiry from ${e.name}`,
    html: `<div style="font-family:Helvetica,Arial,sans-serif">
      <p><strong>${e.name}</strong> · ${e.phone}${e.email ? ` · ${e.email}` : ""}</p>
      <p>${e.message}</p></div>`,
    replyTo: e.email ?? undefined,
  });
}
