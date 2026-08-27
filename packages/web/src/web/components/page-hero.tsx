import { motion } from "motion/react";

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  image?: string;
}) {
  return (
    <section className="relative border-b border-ink/10 bg-paper-deep">
      {image && (
        <>
          <img
            src={image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-linear-to-r from-paper-deep via-paper-deep/80 to-transparent" />
        </>
      )}
      <div className="relative mx-auto max-w-[1240px] px-6 py-16 lg:px-10 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <p className="label text-apple">{eyebrow}</p>
          <h1 className="display mt-3 text-5xl font-black lg:text-7xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-ink-soft">{intro}</p>
        </motion.div>
      </div>
    </section>
  );
}
