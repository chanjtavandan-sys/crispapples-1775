import { Link } from "wouter";
import { FARM } from "../lib/farm";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[720px] px-6 py-32 text-center lg:px-10">
      <p className="label text-apple">404</p>
      <h1 className="display mt-4 text-5xl font-black lg:text-6xl">This row is empty</h1>
      <p className="mt-5 text-ink-soft">
        Nothing grows on that page. Head back to the orchard — the harvest runs {FARM.harvest}.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/shop" className="btn btn-primary">
          Shop the harvest
        </Link>
        <Link to="/" className="btn btn-ghost">
          Home
        </Link>
      </div>
    </section>
  );
}
