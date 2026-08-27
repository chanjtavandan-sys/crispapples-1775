export const FARM = {
  name: "CRISP APPLE'S",
  owner: "Lokpal Chanjta",
  village: "Jubbal",
  district: "Shimla",
  state: "Himachal Pradesh",
  altitude: "7,250 – 7,700 ft",
  phone: "8278705799",
  phoneDisplay: "+91 82787 05799",
  email: "crispapples.jubbal@gmail.com",
  instagram: "Crisp Apple's",
  instagramUrl: "https://instagram.com/",
  harvest: "August – December",
  upiId: "8278705799@upi",
} as const;

export const WHATSAPP_URL = `https://wa.me/91${FARM.phone}`;
export const CALL_URL = `tel:+91${FARM.phone}`;
export const MAIL_URL = `mailto:${FARM.email}`;

export const HOME_STATE = "Himachal Pradesh";
export const DELIVERY_STATES = [
  "Himachal Pradesh",
  "Punjab",
  "Haryana",
  "Chandigarh",
  "Delhi",
  "Uttarakhand",
  "Uttar Pradesh",
  "Rajasthan",
  "Jammu & Kashmir",
];

/** Mirrors shippingFor() on the server. */
export function shippingFor(state: string, subtotal: number) {
  if (subtotal >= 3000) return 0;
  if (state === HOME_STATE) return 120;
  return 190;
}

export function rupees(value: number) {
  return `₹${value.toLocaleString("en-IN")}`;
}

export function packWeight(kg: number) {
  return kg < 1 ? `${kg * 1000} g` : `${kg} kg`;
}
