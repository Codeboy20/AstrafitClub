import aboutGym from "../assets/photos/about-gym.jpg";
import clubWide from "../assets/photos/club-wide.jpg";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

const values = [
  {
    number: "01",
    title: "Less clutter, more confidence",
    copy: "Premium brands rarely need louder design. They need restraint, spacing, and stronger visual confidence.",
  },
  {
    number: "02",
    title: "Built for Indian city routines",
    copy: "The positioning and content reflect local member expectations, practical schedules, and modern urban gym audiences.",
  },
  {
    number: "03",
    title: "Now stable for deployment",
    copy: "Remote image dependency has been removed so the demo stays visually intact when deployed on Vercel.",
  },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A more timeless premium gym website, now rebuilt with better contrast and proper theme support."
        copy="The updated concept shifts away from the earlier blue-green palette into a cleaner monochrome direction with warm neutral highlights."
      />

      <section className="section-pad pt-8">
        <Reveal className="shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="media-frame">
            <img
              src={aboutGym}
              alt="Premium gym interior"
              className="theme-photo h-[32rem] object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="max-w-xl">
            <p className="eyebrow mb-4">Brand Story</p>
            <h2 className="font-display text-4xl leading-tight sm:text-5xl">
              The goal is not to look busier. The goal is to look better.
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted">
              Many gym websites overuse boxes, low-contrast controls, and repeating sections that feel generic. This revision focuses on clarity, mood, and a more premium first impression.
            </p>
            <p className="mt-5 text-lg leading-8 text-muted">
              It works especially well for independent fitness studios, transformation centres, and premium personal training brands that want a sharper digital presence.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="section-pad section-wash">
        <Reveal className="shell">
          <SectionHeading
            eyebrow="Principles"
            title="Three decisions guiding the revised experience."
            copy="These changes directly address readability, theme flexibility, and more reliable deployment."
          />

          <div className="mt-14 space-y-10">
            {values.map((value) => (
              <div key={value.number}>
                <div className="grid gap-4 md:grid-cols-[90px_1fr_1.2fr] md:items-start">
                  <p className="font-display text-2xl text-faint">{value.number}</p>
                  <h3 className="font-display text-2xl">{value.title}</h3>
                  <p className="max-w-2xl text-base leading-8 text-muted">{value.copy}</p>
                </div>
                <div className="soft-line mt-8" />
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="section-pad overflow-hidden">
        <Reveal className="shell sm:hidden">
          <div className="media-frame">
            <img
              src={clubWide}
              alt="Gym training visual"
              className="theme-photo h-56 object-cover object-center"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="mt-8 max-w-2xl">
            <p className="eyebrow mb-4">Space & Mood</p>
            <h2 className="font-display text-4xl leading-tight">
              The brand now feels cinematic without depending on unreadable dark overlays.
            </h2>
            <p className="mt-6 text-lg leading-8 text-soft">
              Full-width imagery, controlled overlays, and theme-safe typography keep the page polished in both light and dark mode.
            </p>
          </div>
        </Reveal>

        <div className="relative hidden sm:block">
          <img
            src={clubWide}
            alt="Gym training visual"
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
          <div className="overlay-band absolute inset-0" />
          <Reveal className="shell relative z-10">
            <div className="max-w-2xl">
              <p className="eyebrow mb-4">Space & Mood</p>
              <h2 className="font-display text-4xl leading-tight sm:text-5xl">
                The brand now feels cinematic without depending on unreadable dark overlays.
              </h2>
              <p className="mt-6 text-lg leading-8 text-soft">
                Full-width imagery, controlled overlays, and theme-safe typography keep the page polished in both light and dark mode.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
