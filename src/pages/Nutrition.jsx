import nutritionScene from "../assets/photos/nutrition.jpg";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { mealHighlights, sampleMeals } from "../data/siteData";

export default function Nutrition() {
  return (
    <>
      <PageHero
        eyebrow="Diet & Meal Plans"
        title="Nutrition guidance that respects Indian kitchens, busy workdays, and real compliance."
        copy="The visual treatment is now local, theme-safe, and much easier to read in both dark and light mode."
      />

      <section className="section-pad pt-8">
        <Reveal className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="max-w-xl">
            <p className="eyebrow mb-4">Meal Philosophy</p>
            <h2 className="font-display text-4xl leading-tight sm:text-5xl">
              High adherence matters more than perfection.
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted">
              The strongest nutrition pages feel reassuring, not restrictive. This version frames meal planning as premium guidance with practical structure and clear visibility.
            </p>
          </div>

          <div className="space-y-8">
            {mealHighlights.map((highlight) => (
              <div key={highlight.title}>
                <h3 className="font-display text-2xl">{highlight.title}</h3>
                <p className="mt-3 max-w-xl text-base leading-8 text-muted">{highlight.copy}</p>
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
              src={nutritionScene}
              alt="Nutrition planning visual"
              className="theme-photo h-56 object-cover object-center"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="mt-8 max-w-2xl">
            <p className="eyebrow mb-4">Sample Day</p>
            <h2 className="font-display text-4xl leading-tight">
              Show a sample plan like a lifestyle blueprint, not a hospital chart.
            </h2>
          </div>

          <div className="mt-10 grid gap-6">
            {sampleMeals.map((item) => (
              <div key={item.time} className="glass-surface rounded-[1.7rem] p-6">
                <p className="accent-text text-sm uppercase tracking-[0.26em]">{item.time}</p>
                <h3 className="font-display mt-3 text-2xl">{item.meal}</h3>
                <p className="mt-3 text-base leading-8 text-soft">{item.note}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="relative hidden sm:block">
          <img
            src={nutritionScene}
            alt="Nutrition planning visual"
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
          <div className="overlay-band absolute inset-0" />
          <Reveal className="shell relative z-10">
            <div className="max-w-2xl">
              <p className="eyebrow mb-4">Sample Day</p>
              <h2 className="font-display text-4xl leading-tight sm:text-5xl">
                Show a sample plan like a lifestyle blueprint, not a hospital chart.
              </h2>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {sampleMeals.map((item) => (
                <div key={item.time} className="glass-surface rounded-[1.7rem] p-6">
                  <p className="accent-text text-sm uppercase tracking-[0.26em]">{item.time}</p>
                  <h3 className="font-display mt-3 text-2xl">{item.meal}</h3>
                  <p className="mt-3 text-base leading-8 text-soft">{item.note}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <Reveal className="shell glass-surface rounded-[2.5rem] px-6 py-10 sm:px-10 lg:px-14">
          <SectionHeading
            eyebrow="Coaching Outcome"
            title="The nutrition page should calm people down and make the plan feel doable."
            copy="That sense of clarity is often what moves a prospect from browsing to enquiring."
          />
        </Reveal>
      </section>
    </>
  );
}
