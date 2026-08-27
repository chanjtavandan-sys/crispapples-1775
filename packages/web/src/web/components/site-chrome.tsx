import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, Phone, ShoppingBasket, X, Instagram, Mail, MapPin } from "lucide-react";
import { CALL_URL, FARM, MAIL_URL, WHATSAPP_URL, rupees } from "../lib/farm";
import { useCart } from "./cart";
import { CartDrawer } from "./cart-drawer";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/orchard", label: "The Orchard" },
  { href: "/gifting", label: "Gifting" },
  { href: "/bulk", label: "Bulk" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

function Marquee() {
  const items = [
    `Grown at ${FARM.altitude}`,
    `Jubbal · Shimla · Himachal Pradesh`,
    "Harvest August – December",
    "15+ apple varieties",
    "Picked, graded and packed by the family",
    "Free delivery above ₹3,000",
  ];
  const strip = [...items, ...items];
  return (
    <div className="overflow-hidden bg-apple text-paper">
      <div className="marquee-track py-2">
        {strip.map((item, i) => (
          <span key={i} className="label mx-6 whitespace-nowrap opacity-90">
            {item} <span className="mx-4 opacity-50">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Header() {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count, subtotal, setOpen } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  return (
    <header className="sticky top-0 z-40">
      <Marquee />
      <div
        className={`border-b border-ink/10 transition-colors duration-300 ${
          scrolled ? "bg-paper/95 backdrop-blur-sm" : "bg-paper"
        }`}
      >
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-6 py-4 lg:px-10">
          <Link to="/" className="flex shrink-0 items-baseline gap-3">
            <span className="display text-2xl font-black text-apple lg:text-[26px]">
              CRISP APPLE&rsquo;S
            </span>
            <span className="label hidden whitespace-nowrap text-ink-soft 2xl:inline">Est. Jubbal, Shimla</span>
          </Link>

          <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
            {NAV.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`label whitespace-nowrap transition-colors hover:text-apple ${
                  location === item.href ? "text-apple" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href={CALL_URL} className="label hidden items-center gap-2 whitespace-nowrap text-ink hover:text-apple 2xl:flex">
              <Phone size={14} /> {FARM.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="btn btn-primary relative !px-4 !py-3"
              aria-label="Open basket"
            >
              <ShoppingBasket size={16} />
              <span className="hidden sm:inline">{count > 0 ? rupees(subtotal) : "Basket"}</span>
              {count > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center border border-paper bg-leaf px-1 text-[11px] font-semibold text-paper">
                  {count}
                </span>
              )}
            </button>
            <button
              type="button"
              className="lg:hidden"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-ink/10 bg-paper px-6 py-4 lg:hidden">
            {NAV.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="label block border-b border-ink/10 py-3 last:border-0"
              >
                {item.label}
              </Link>
            ))}
            <Link to="/track" className="label block border-b border-ink/10 py-3">
              Track order
            </Link>
            <a href={CALL_URL} className="label flex items-center gap-2 py-3 text-apple">
              <Phone size={14} /> {FARM.phoneDisplay}
            </a>
          </div>
        )}
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-ink/15 bg-ink text-paper">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-6 py-16 lg:grid-cols-4 lg:px-10">
        <div className="lg:col-span-2">
          <p className="display text-3xl font-black text-blush">CRISP APPLE&rsquo;S</p>
          <p className="mt-4 max-w-md text-sm text-paper/70">
            A family apple orchard in Jubbal, Shimla, standing between {FARM.altitude} in the
            Himalayas. Owned and worked by {FARM.owner}. We pick, grade and pack every box
            ourselves — nothing passes through a mandi on its way to you.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn btn-primary">
              WhatsApp us
            </a>
            <a
              href={CALL_URL}
              className="btn border border-paper/40 text-paper hover:bg-paper hover:text-ink"
            >
              Call the farm
            </a>
          </div>
        </div>

        <div>
          <p className="label text-blush">Visit / Write</p>
          <ul className="mt-4 space-y-3 text-sm text-paper/75">
            <li className="flex gap-3">
              <MapPin size={16} className="mt-1 shrink-0 text-apple" />
              <span>
                {FARM.name}
                <br />
                Village {FARM.village}, Tehsil Jubbal
                <br />
                District {FARM.district}, {FARM.state} 171207
              </span>
            </li>
            <li className="flex gap-3">
              <Phone size={16} className="mt-1 shrink-0 text-apple" />
              <a href={CALL_URL} className="hover:text-blush">
                {FARM.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail size={16} className="mt-1 shrink-0 text-apple" />
              <a href={MAIL_URL} className="break-all hover:text-blush">
                {FARM.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Instagram size={16} className="mt-1 shrink-0 text-apple" />
              <span>{FARM.instagram}</span>
            </li>
          </ul>
        </div>

        <div>
          <p className="label text-blush">Orchard</p>
          <ul className="mt-4 space-y-2 text-sm text-paper/75">
            <li>
              <Link to="/shop" className="hover:text-blush">
                All varieties
              </Link>
            </li>
            <li>
              <Link to="/shop?category=fruit" className="hover:text-blush">
                Other fruits &amp; nuts
              </Link>
            </li>
            <li>
              <Link to="/orchard" className="hover:text-blush">
                Our story
              </Link>
            </li>
            <li>
              <Link to="/bulk" className="hover:text-blush">
                Bulk &amp; wholesale
              </Link>
            </li>
            <li>
              <Link to="/gifting" className="hover:text-blush">
                Gifting &amp; hampers
              </Link>
            </li>
            <li>
              <Link to="/delivery" className="hover:text-blush">
                Delivery &amp; packing
              </Link>
            </li>
            <li>
              <Link to="/track" className="hover:text-blush">
                Track an order
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-blush">
                Questions
              </Link>
            </li>
            <li>
              <Link to="/farm-orders" className="text-paper/40 hover:text-blush">
                Farm login
              </Link>
            </li>
          </ul>
          <p className="label mt-8 text-paper/40">Harvest {FARM.harvest}</p>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-2 px-6 pt-6 pb-24 text-xs text-paper/45 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:pb-6">
          <span>© {new Date().getFullYear()} CRISP APPLE&rsquo;S · Proprietor {FARM.owner}</span>
          <span>Payments to UPI {FARM.phone} · Cash on delivery available</span>
        </div>
      </div>
    </footer>
  );
}

export function FloatingContact() {
  return (
    <div className="fixed bottom-24 right-4 z-30 flex flex-col gap-3 lg:hidden">
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        className="flex h-12 w-12 items-center justify-center bg-leaf text-paper shadow-lg"
        aria-label="WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.174.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 016.988 2.898 9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.886 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.548 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
      <a
        href={CALL_URL}
        className="flex h-12 w-12 items-center justify-center bg-apple text-paper shadow-lg"
        aria-label="Call"
      >
        <Phone size={20} />
      </a>
    </div>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col paper-grain">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingContact />
      <CartDrawer />
    </div>
  );
}
