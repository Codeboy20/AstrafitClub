import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { serviceFeatures } from "../data/siteData";

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Programs presented with depth, cleaner contrast, and a more editorial rhythm."
        copy="The updated service page keeps the layouts fluid while making sure text and calls to action stay clearly visible in every mode."
      />

      <section className="section-pad pt-8">
        <Reveal className="shell space-y-20">
          {serviceFeatures.map((feature, index) => (
            <div
              key={feature.title}
              className={`grid gap-10 lg:grid-cols-2 lg:items-center ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}
            >
              <div className="media-frame">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="theme-photo h-[28rem] object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="max-w-xl">
                <p className="eyebrow mb-4">Program {index + 1}</p>
                <h2 className="font-display text-4xl leading-tight sm:text-5xl">{feature.title}</h2>
                <p className="mt-6 text-lg leading-8 text-muted">{feature.copy}</p>
                <div className="text-faint mt-8 space-y-3 text-sm uppercase tracking-[0.22em]">
                  {feature.bullets.map((bullet) => (
                    <p key={bullet}>{bullet}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="section-pad section-wash">
        <Reveal className="shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Format Mix"
            title="A cleaner way to show variety without filling the screen with boxes."
            copy="Wide lists, split layouts, and quiet dividers keep the experience modern and premium."
          />

          <div className="grid gap-y-8 text-lg text-soft sm:grid-cols-2 sm:gap-x-10">
            <div className="quote-strip pt-6">One-to-one coaching</div>
            <div className="quote-strip pt-6">Semi-private strength training</div>
            <div className="quote-strip pt-6">Fat-loss transformation journeys</div>
            <div className="quote-strip pt-6">Mobility and recovery sessions</div>
            <div className="quote-strip pt-6">Sports conditioning blocks</div>
            <div className="quote-strip pt-6">Corporate wellness activations</div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
