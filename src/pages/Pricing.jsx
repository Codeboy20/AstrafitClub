import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { pricingFaq, pricingPlans } from "../data/siteData";

export default function Pricing() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Pricing that feels premium through clarity, not clutter."
        copy="The middle plan still leads visually, but the whole section now uses a calmer monochrome theme and stronger visibility."
      />

      <section className="section-pad pt-8">
        <Reveal className="shell">
          <div className="grid gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-[2rem] p-8 ${plan.highlight ? "glass-surface subtle-shadow scale-[1.03]" : "panel-soft"}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-3xl">{plan.name}</p>
                    <p className="mt-4 text-sm leading-7 text-muted">{plan.copy}</p>
                  </div>
                  {plan.highlight ? <span className="theme-tag">Elevated</span> : null}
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

      <section className="section-pad section-wash">
        <Reveal className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="What Members Get"
            title="Supporting detail below the plans keeps the primary decision area elegant."
            copy="This structure answers practical questions without turning the pricing area into a cluttered comparison table."
          />

          <div className="grid gap-x-8 gap-y-8 text-soft sm:grid-cols-2">
            <div className="quote-strip pt-6">Progress assessments and baseline tracking</div>
            <div className="quote-strip pt-6">Coach guidance tailored to goal type</div>
            <div className="quote-strip pt-6">Flexible batches for workday schedules</div>
            <div className="quote-strip pt-6">Member onboarding and habit support</div>
            <div className="quote-strip pt-6">Access to premium training zones</div>
            <div className="quote-strip pt-6">Add-on nutrition and recovery upgrades</div>
          </div>
        </Reveal>
      </section>

      <section className="section-pad">
        <Reveal className="shell">
          <SectionHeading eyebrow="FAQ" title="A quiet FAQ section keeps friction low without breaking the visual mood." />

          <div className="mt-12 space-y-4">
            {pricingFaq.map((item) => (
              <details key={item.question} className="glass-surface rounded-[1.5rem] px-6 py-5">
                <summary className="cursor-pointer list-none font-semibold">{item.question}</summary>
                <p className="mt-4 max-w-3xl text-base leading-8 text-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
