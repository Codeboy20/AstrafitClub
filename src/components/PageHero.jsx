import Reveal from "./Reveal";

export default function PageHero({ eyebrow, title, copy }) {
  return (
    <section className="relative overflow-hidden pb-10 pt-36 sm:pb-16 sm:pt-40">
      <div className="orb left-[-8rem] top-10 h-56 w-56 bg-[var(--accent)]" />
      <div className="orb right-[-6rem] top-24 h-48 w-48 bg-white/18" />
      <Reveal className="shell relative z-10">
        <div className="max-w-4xl">
          <p className="eyebrow mb-5">{eyebrow}</p>
          <h1 className="font-display text-5xl leading-none sm:text-6xl lg:text-7xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{copy}</p>
        </div>
      </Reveal>
    </section>
  );
}
