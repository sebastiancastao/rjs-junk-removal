import Image from "next/image";
import logo from "../Captura de pantalla 2026-06-14 151856.png";
import mascot from "../ChatGPT Image Jun 14, 2026, 05_50_57 PM.png";
import { Reveal } from "./components/reveal";

const business = {
  name: "RJ's Junk Removal-Moving",
  phoneDisplay: "(555) 000-0000",
  phoneHref: "tel:+15550000000",
  email: "hello@rjsjunkremoval.com",
  serviceArea: [
    "Tallahassee, FL",
    "Nearby Tallahassee neighborhoods",
    "Surrounding communities",
  ],
  hours: "Mon-Sat | 7:00 AM - 7:00 PM",
};

const heroChecks = [
  "Fast pickup scheduling",
  "Heavy-item lifting handled for you",
  "Garage, apartment, and move-out cleanups",
  "A crew that shows up and clears the job",
];

const workIncludes = [
  "Junk removal",
  "Clean outs",
  "Moving labor",
  "Demo and haul offs",
];

const stats = [
  {
    value: "Tallahassee",
    label: "active local service and community presence",
  },
  {
    value: "632+",
    label: "views on a recent Facebook job post",
  },
  {
    value: "702+",
    label: "views on another recent Tallahassee post",
  },
];

const services = [
  {
    title: "Household Junk Removal",
    tag: "Most requested",
    description:
      "Furniture, mattresses, boxes, bagged trash, and all the general clutter that takes over spare rooms and hallways.",
  },
  {
    title: "Garage and Shed Cleanouts",
    tag: "Space reset",
    description:
      "Packed garages, sheds, and storage areas cleared fast so the space becomes usable again instead of staying buried.",
  },
  {
    title: "Appliance and Bulk Pickup",
    tag: "Heavy lift",
    description:
      "Refrigerators, washers, dryers, couches, tables, and oversized items hauled without you dragging them to the curb.",
  },
  {
    title: "Property and Move-Out Cleanouts",
    tag: "Full volume",
    description:
      "Rental turnovers, estate cleanouts, eviction cleanup, and larger hauling jobs where speed and reliability matter.",
  },
];

const steps = [
  {
    title: "Show the job",
    description:
      "Send photos or book a quick on-site look so the scope is clear from the start.",
  },
  {
    title: "Approve the quote",
    description:
      "You get a straightforward price based on the volume, access, and labor required.",
  },
  {
    title: "Get the space back",
    description:
      "The crew lifts, loads, hauls, and sweeps up so the area is left clean and usable.",
  },
];

const reasons = [
  {
    title: "Clear communication",
    description:
      "You get a real arrival window, direct contact, and a quote before work starts.",
  },
  {
    title: "Built for urgent jobs",
    description:
      "Useful for move-outs, tenant turnovers, bulky pickups, and clutter that has to go now.",
  },
  {
    title: "Responsible disposal",
    description:
      "Reusable or recyclable material can be separated when possible instead of treating everything as landfill.",
  },
];

const reviews = [
  {
    quote:
      "If any of our friends or have friends in this area please know you will not be disappointed if you contact RJ!!!",
    name: "Kristi Houk",
  },
  {
    quote:
      "No job is too big or small. That is exactly the kind of positioning a local junk removal company should own.",
    name: "Facebook post theme",
  },
  {
    quote:
      "Their feed reads like a crew that is active, visible in Tallahassee, and regularly posting real work instead of stock marketing.",
    name: "Social proof summary",
  },
];

const facebookPosts = [
  {
    location: "YouFit Gyms, Tallahassee",
    highlight: "No job is too big or small",
    detail:
      "A pinned-style post centered on broad hauling capability and direct contact.",
    metric: "632 views",
  },
  {
    location: "Tallahassee, Florida",
    highlight: "Big win for Starbucks",
    detail:
      "Shows the brand posting real local cleanup jobs instead of generic promotional copy.",
    metric: "702 views",
  },
  {
    location: "Tallahassee, Florida",
    highlight: "Hiring dependable labor help",
    detail:
      "Signals an active operation and a crew that is still growing around local demand.",
    metric: "Recent post",
  },
];

export default function HomePage() {
  return (
    <main className="landing-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <section className="hero-shell">
        <Reveal
          as="header"
          className="topbar glass-panel topbar-minimal"
          variant="up"
        >
          <div className="brand brand-header">
            <div className="brand-logo-wrap">
              <Image
                src={logo}
                alt="RJ's Junk Removal logo"
                className="brand-logo"
                priority
              />
            </div>
            <div className="brand-copy">
              <p className="eyebrow">RJ&apos;s junk hauling</p>
              <h2>{business.name}</h2>
              <p className="brand-meta">Tallahassee junk removal and moving help</p>
              <div className="topbar-subline">
                <span>{business.serviceArea[0]}</span>
                <span>{business.hours}</span>
              </div>
            </div>
          </div>

          <div className="topbar-actions">
            <a className="topbar-phone" href={business.phoneHref}>
              {business.phoneDisplay}
            </a>
            <a className="button button-primary" href="#quote">
              Get quote
            </a>
          </div>
        </Reveal>

        <div className="hero-canvas" id="quote">
          <Reveal className="hero-copy-panel" variant="left" delay={80}>
            <p className="eyebrow hero-location">Tallahassee, Florida</p>
            <h1 className="hero-title">
              <span className="hero-title-top">RJ&apos;S JUNK REMOVAL</span>
              <span className="hero-title-accent">HAULS IT ALL.</span>
            </h1>
            <p className="hero-text">
              From one heavy pickup to full cleanouts, RJ&apos;s
              Junk Removal-Moving clears garages, rentals, apartments, and
              bulky junk fast. No job too big or small.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#quote">
                Get a free estimate
              </a>
              <a className="button button-ghost" href={business.phoneHref}>
                Call {business.phoneDisplay}
              </a>
            </div>

            <div className="hero-proof-chip">
              <strong>Local word of mouth</strong>
              <span>
                Kristi Houk: &ldquo;You will not be disappointed if you contact
                RJ.&rdquo;
              </span>
            </div>
          </Reveal>

          <Reveal className="hero-visual-panel" variant="right" delay={160}>
            <div className="hero-visual-aura hero-visual-aura-one" aria-hidden="true" />
            <div className="hero-visual-aura hero-visual-aura-two" aria-hidden="true" />
            <p className="hero-poster-kicker">No job too big or small</p>
            <div className="hero-truck-badge">We haul it all!</div>
            <div className="hero-logo-chip">
              <Image
                src={logo}
                alt="RJ's Junk Removal logo"
                className="hero-logo-chip-image"
              />
            </div>
            <div className="hero-mascot-frame">
              <Image
                src={mascot}
                alt="RJ's Junk Removal cartoon mascot standing in front of a loaded trailer"
                className="hero-mascot-image"
                priority
              />
            </div>
          </Reveal>

          <Reveal className="hero-detail-row" variant="up" delay={240}>
            <div className="hero-check-panel">
              <p className="hero-check-title">Best for customers who need:</p>
              <ul>
                {heroChecks.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="hero-contact-card">
              <p className="hero-contact-title">Interested?</p>
              <a className="hero-contact-link" href={business.phoneHref}>
                {business.phoneDisplay}
              </a>
              <a
                className="hero-contact-link hero-contact-link-secondary"
                href={`mailto:${business.email}`}
              >
                {business.email}
              </a>
            </div>

            <div className="hero-work-card">
              <p className="hero-work-title">Work includes</p>
              <ul>
                {workIncludes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="stats-strip">
        {stats.map((item, index) => (
          <Reveal
            as="article"
            className="stat-card"
            key={item.value}
            delay={index * 90}
            variant="up"
          >
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </Reveal>
        ))}
      </section>

      <section className="content-section">
        <Reveal className="section-heading" variant="up">
          <p className="eyebrow">What we remove</p>
          <h2>Built around the kind of jobs they already post publicly.</h2>
        </Reveal>

        <div className="service-grid">
          {services.map((service, index) => (
            <Reveal
              as="article"
              className="service-card"
              key={service.title}
              delay={index * 90}
              variant={index % 2 === 0 ? "left" : "right"}
            >
              <div className="service-card-top">
                <span className="service-index">0{index + 1}</span>
                <span className="service-tag">{service.tag}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="content-section process-shell">
        <Reveal className="section-heading" variant="up">
          <p className="eyebrow">How it works</p>
          <h2>Simple booking flow for Tallahassee pickups and cleanouts.</h2>
        </Reveal>

        <div className="process-grid">
          {steps.map((step, index) => (
            <Reveal
              as="article"
              className="process-card"
              key={step.title}
              delay={index * 110}
              variant="up"
            >
              <span className="process-number">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="content-section proof-grid">
        <Reveal className="proof-panel" variant="left">
          <div className="section-heading">
            <p className="eyebrow">Why people call RJ&apos;s</p>
            <h2>Strong local service businesses win with visible proof and clear messaging.</h2>
          </div>

          <div className="reason-list">
            {reasons.map((reason, index) => (
              <Reveal
                as="article"
                className="reason-card"
                key={reason.title}
                delay={index * 90}
                variant="up"
              >
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <div className="review-stack">
          {reviews.map((review, index) => (
            <Reveal
              as="blockquote"
              className="review-card"
              key={review.quote}
              delay={index * 100}
              variant="right"
            >
              <span className="review-badge">0{index + 1}</span>
              <p>&ldquo;{review.quote}&rdquo;</p>
              <footer>{review.name}</footer>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="content-section">
        <Reveal className="section-heading" variant="up">
          <p className="eyebrow">From Facebook</p>
          <h2>Use the real feed as proof that the business is active in Tallahassee.</h2>
        </Reveal>

        <div className="facebook-feed-grid">
          {facebookPosts.map((post, index) => (
            <Reveal
              as="article"
              className="facebook-card"
              key={`${post.location}-${post.highlight}`}
              delay={index * 90}
              variant={index % 2 === 0 ? "left" : "right"}
            >
              <div className="facebook-card-top">
                <span className="facebook-badge">Facebook</span>
                <span className="facebook-metric">{post.metric}</span>
              </div>
              <p className="facebook-location">{post.location}</p>
              <h3>{post.highlight}</h3>
              <p>{post.detail}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal as="section" className="final-cta" variant="up">
        <div className="final-cta-copy">
          <p className="eyebrow">Need it gone fast?</p>
          <h2>Book RJ&apos;s for Tallahassee pickups, cleanouts, and moving help.</h2>
          <p>
            Fast scheduling, straightforward pricing, and a crew that shows up
            ready to load, haul, and leave the area clean.
          </p>
        </div>

        <div className="final-cta-actions">
          <a className="button button-primary" href={business.phoneHref}>
            Call {business.phoneDisplay}
          </a>
          <a
            className="button button-secondary"
            href={`mailto:${business.email}`}
          >
            Email for a quote
          </a>
        </div>
      </Reveal>
    </main>
  );
}
