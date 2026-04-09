import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { trainers, testimonials } from "../data/siteData";

export default function Trainers() {
  return (
    <>
      <PageHero
        eyebrow="Trainers"
        title="A coaching team introduced like experts, not thumbnails in a rigid card grid."
        copy="Large local visuals, softer panels, and improved theme contrast keep this page premium and dependable across modes."
      />

      <section className="section-pad pt-8">
        <Reveal className="shell space-y-20">
          {trainers.map((trainer, index) => (
            <div
              key={trainer.name}
              className={`grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}
            >
              <div className="media-frame">
                <img src={trainer.image} alt={trainer.name} className="theme-photo h-[30rem] object-cover" />
              </div>
              <div className="max-w-xl">
                <p className="eyebrow mb-4">{trainer.role}</p>
                <h2 className="font-display text-4xl leading-tight sm:text-5xl">{trainer.name}</h2>
                <p className="mt-6 text-lg leading-8 text-muted">{trainer.copy}</p>
                <div className="mt-8">
                  <p className="accent-text text-sm uppercase tracking-[0.26em]">Speciality</p>
                  <p className="mt-2 text-xl text-soft">{trainer.specialty}</p>
                </div>
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="section-pad">
        <Reveal className="shell grid gap-8 lg:grid-cols-2">
          {testimonials.slice(0, 2).map((testimonial) => (
            <div key={testimonial.name} className="quote-strip">
              <p className="text-2xl leading-10 text-soft">"{testimonial.quote}"</p>
              <p className="mt-8 font-semibold">{testimonial.name}</p>
              <p className="mt-1 text-sm text-faint">{testimonial.detail}</p>
            </div>
          ))}
        </Reveal>
      </section>
    </>
  );
}
