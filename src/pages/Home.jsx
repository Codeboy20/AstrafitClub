import { useState } from "react";
import { Link } from "react-router-dom";
import clubWide from "../assets/photos/club-wide.jpg";
import groupTraining from "../assets/photos/group-training.jpg";
import heroGym from "../assets/photos/hero-gym.jpg";
import trainerArjun from "../assets/photos/trainer-arjun.jpg";
import { ArrowIcon, iconMap } from "../components/Icons";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { pricingPlans, services, stats, testimonials, trainers } from "../data/siteData";

export default function Home() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <section id="top" className="relative min-h-screen overflow-hidden pt-32">
        <div className="hero-grid" />
        <div className="hero-glow-left" />
        <div className="hero-glow-right" />

        <Reveal className="shell relative z-10 flex min-h-[calc(100vh-7.5rem)] flex-col justify-center py-10">
          <div className="mx-auto max-w-5xl text-center">
            <p className="eyebrow fade-up">WELCOME</p>
            <h1 className="font-display fade-up fade-delay-1 mt-5 text-4xl leading-[0.96] sm:text-5xl lg:text-[5.1rem] xl:text-[5.5rem]">
              Train With Purpose. Transform With Power.
            </h1>
            <p className="fade-up fade-delay-2 text-muted mx-auto mt-6 max-w-3xl text-base leading-7 sm:text-lg sm:leading-8">
              Built for relentless discipline, stronger bodies, and the kind of progress that speaks before you do.
            </p>

            <div className="fade-up fade-delay-3 mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/pricing" className="btn-primary min-w-[190px]">
                Explore plans
                <ArrowIcon />
              </Link>
              <a href="#contact" className="btn-secondary min-w-[190px]">
                Book a walkthrough
              </a>
            </div>

            <p className="mt-8 text-base font-medium sm:text-lg">
              850+ members trained across transformation, strength, and lifestyle fitness programs
            </p>
          </div>

          <div className="mt-24 grid items-end gap-6 sm:mt-28 lg:mt-36 lg:grid-cols-[0.26fr_0.48fr_0.26fr]">
            <div className="hidden lg:block">
              <div className="media-frame subtle-shadow -ml-14 rotate-[-8deg]">
                <img
                  src={groupTraining}
                  alt="Group training session"
                  className="theme-photo h-[18rem] object-cover"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>

            <div className="media-frame subtle-shadow relative p-3">
              <img
                src={heroGym}
                alt="Premium gym training session"
                className="theme-photo h-[19rem] rounded-[1.7rem] object-cover sm:h-[30rem] sm:rounded-[2rem] lg:h-[36rem]"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
              <div className="glass-surface mt-3 rounded-[1.4rem] px-4 py-4 sm:absolute sm:bottom-7 sm:left-7 sm:right-7 sm:mt-0 sm:rounded-[1.8rem] sm:px-5 sm:py-5">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-faint text-xs uppercase tracking-[0.26em]">Signature result</p>
                    <p className="font-display mt-2 text-xl sm:text-3xl">Visible transformation in 12 weeks</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="accent-text text-2xl font-semibold sm:text-3xl">+92%</p>
                    <p className="text-faint mt-1 text-sm">member retention</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="media-frame subtle-shadow ml-10 rotate-[8deg]">
                <img
                  src={trainerArjun}
                  alt="Personal trainer portrait"
                  className="theme-photo h-[20rem] object-cover"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-pill text-left">
                <p className="font-display text-2xl">{stat.value}</p>
                <p className="text-faint mt-2 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="services" className="section-pad section-wash">
        <Reveal className="shell grid gap-12 lg:grid-cols-[0.86fr_1.14fr]">
          <SectionHeading
            eyebrow="Services"
            title="Open, premium sections that communicate value without falling into a heavy template feel."
            copy="The homepage keeps the structure fluid while using real imagery, stronger hierarchy, and quieter panels for a more expensive first impression."
          />

          <div className="space-y-8">
            {services.map((service) => {
              const Icon = iconMap[service.icon];

              return (
                <div key={service.id}>
                  <div className="flex gap-5 sm:items-start">
                    <div className="pt-1 text-sm text-faint">{service.id}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <div className="panel-soft inline-flex h-11 w-11 items-center justify-center rounded-full">
                          <Icon />
                        </div>
                        <h3 className="font-display text-2xl">{service.title}</h3>
                      </div>
                      <p className="mt-4 max-w-xl text-base leading-8 text-muted">{service.copy}</p>
                    </div>
                  </div>
                  <div className="soft-line mt-8" />
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      <section className="section-pad overflow-hidden">
        <Reveal className="shell sm:hidden">
          <div className="media-frame">
            <img
              src={clubWide}
              alt="Premium club atmosphere"
              className="theme-photo h-56 object-cover object-center"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="mt-8">
            <p className="eyebrow mb-4">Atmosphere</p>
            <h2 className="font-display text-4xl leading-tight">
              Built for disciplined mornings, sharp evening sessions, and members who expect something premium.
            </h2>
            <div className="mt-8 grid gap-5">
              <div>
                <p className="text-faint text-sm uppercase tracking-[0.28em]">Recovery zone</p>
                <p className="mt-2 text-lg text-soft">Mobility, stretch, and cooldown rituals</p>
              </div>
              <div>
                <p className="text-faint text-sm uppercase tracking-[0.28em]">Lighting</p>
                <p className="mt-2 text-lg text-soft">Clean, moody, and focus-driven</p>
              </div>
              <div>
                <p className="text-faint text-sm uppercase tracking-[0.28em]">Community</p>
                <p className="mt-2 text-lg text-soft">High standards without intimidation</p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="relative hidden sm:block">
          <img
            src={clubWide}
            alt="Premium club atmosphere"
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
          <div className="overlay-band absolute inset-0" />
          <Reveal className="shell relative z-10 grid gap-16 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow mb-4">Atmosphere</p>
              <h2 className="font-display text-4xl leading-tight sm:text-5xl">
                Built for disciplined mornings, sharp evening sessions, and members who expect something premium.
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1">
              <div>
                <p className="text-faint text-sm uppercase tracking-[0.28em]">Recovery zone</p>
                <p className="mt-2 text-lg text-soft">Mobility, stretch, and cooldown rituals</p>
              </div>
              <div>
                <p className="text-faint text-sm uppercase tracking-[0.28em]">Lighting</p>
                <p className="mt-2 text-lg text-soft">Clean, moody, and focus-driven</p>
              </div>
              <div>
                <p className="text-faint text-sm uppercase tracking-[0.28em]">Community</p>
                <p className="mt-2 text-lg text-soft">High standards without intimidation</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="trainers" className="section-pad">
        <Reveal className="shell">
          <SectionHeading
            eyebrow="Trainers"
            title="Coach profiles that feel polished, human, and premium."
            copy="Editorial spacing and real trainer photography keep the section credible without turning it into a grid of rigid cards."
          />

          <div className="mt-16 space-y-16">
            {trainers.slice(0, 2).map((trainer, index) => (
              <div
                key={trainer.name}
                className={`grid gap-8 lg:grid-cols-2 lg:items-center ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}
              >
                <div className="media-frame">
                <img src={trainer.image} alt={trainer.name} className="theme-photo h-[26rem] object-cover" loading="lazy" decoding="async" />
                </div>
                <div className="max-w-xl">
                  <p className="text-faint text-sm uppercase tracking-[0.3em]">{trainer.role}</p>
                  <h3 className="font-display mt-4 text-4xl">{trainer.name}</h3>
                  <p className="mt-5 text-lg leading-8 text-muted">{trainer.copy}</p>
                  <p className="accent-text mt-8 text-sm uppercase tracking-[0.28em]">Focus</p>
                  <p className="mt-2 text-xl text-soft">{trainer.specialty}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="section-pad">
        <Reveal className="shell">
          <SectionHeading
            eyebrow="Testimonials"
            title="Trust signals with breathing space."
            copy="The testimonial treatment stays clean and readable in both themes."
            align="center"
          />

          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="quote-strip">
                <p className="text-xl leading-9 text-soft">"{testimonial.quote}"</p>
                <p className="mt-8 font-semibold">{testimonial.name}</p>
                <p className="mt-1 text-sm text-faint">{testimonial.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="pricing" className="section-pad">
        <Reveal className="shell">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Pricing"
              title="Soft premium panels with one plan subtly elevated."
              copy="The key action areas stay clearly visible before hover, with a cleaner white-black direction inspired by modern premium websites."
            />
            <Link to="/pricing" className="accent-text text-sm uppercase tracking-[0.28em]">
              View full pricing
            </Link>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-[2rem] p-8 ${plan.highlight ? "glass-surface subtle-shadow scale-[1.02]" : "panel-soft"}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-3xl">{plan.name}</p>
                    <p className="mt-3 max-w-xs text-sm leading-7 text-muted">{plan.copy}</p>
                  </div>
                  {plan.highlight ? <span className="theme-tag">Most popular</span> : null}
                </div>
                <div className="mt-10 flex items-end gap-2">
                  <p className="font-display text-5xl">{plan.price}</p>
                  <p className="pb-1 text-faint">{plan.period}</p>
                </div>
                <div className="soft-line my-8" />
                <div className="space-y-3 text-sm text-soft">
                  {plan.features.map((feature) => (
                    <p key={feature}>{feature}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="section-pad">
        <Reveal className="shell glass-surface rounded-[2.5rem] px-6 py-10 sm:px-10 lg:px-14">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow mb-4">Call To Action</p>
              <h2 className="font-display text-4xl leading-tight sm:text-5xl">
                Your gym can feel premium online before a single sales conversation starts.
              </h2>
            </div>
            <Link to="/about" className="btn-primary">
              Explore the full demo
            </Link>
          </div>
        </Reveal>
      </section>

      <section id="contact" className="section-pad pt-10">
        <Reveal className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="max-w-lg">
            <p className="eyebrow mb-4">Contact</p>
            <h2 className="font-display text-4xl leading-tight sm:text-5xl">
              Clean contact UI with premium spacing and readable controls.
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted">
              The form stays frontend-only, but the presentation is now lighter, sharper, and more aligned with the premium reference direction you shared.
            </p>
          </div>

          <form
            className="glass-surface rounded-[2rem] p-6 sm:p-8"
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="label-muted">Full name</span>
                <input required className="field-line mt-3" placeholder="Your name" />
              </label>
              <label className="block">
                <span className="label-muted">Phone number</span>
                <input required className="field-line mt-3" placeholder="+91 98xxxxxx12" />
              </label>
              <label className="block sm:col-span-2">
                <span className="label-muted">Email</span>
                <input type="email" required className="field-line mt-3" placeholder="owner@gymbrand.com" />
              </label>
              <label className="block sm:col-span-2">
                <span className="label-muted">What are you planning?</span>
                <textarea
                  rows="4"
                  className="field-line mt-3 resize-none"
                  placeholder="A new gym launch, a brand refresh, or a higher-end website demo."
                />
              </label>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button type="submit" className="btn-primary">
                Request a callback
              </button>
              {submitted ? <p className="accent-text text-sm">Demo enquiry received. We will reach out within 24 hours.</p> : null}
            </div>
          </form>
        </Reveal>
      </section>
    </>
  );
}
