import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  ShieldCheck,
  Truck,
  Handshake,
  UserRound,
  Map,
  Plug,
  House,
  CreditCard,
  Bell,
  LockKeyhole,
  Clock3,
  UserRoundCheck,
  CircleCheck,
  CircleX,
  ChevronDown,
  Plus,
  Radar,
  Route,
} from "lucide-react";
import { COLORS, FONT_FAMILY, FONT_SIZE } from "../../../Const/Display";
import heroBg from "../../../assets/homev1-background-image.png";
import driverImg from "../../../assets/Gemini_Generated_Image_fal1pxfal1pxfal1.png";
import fraudImg from "../../../assets/Gemini_Generated_Image_xq3k1axq3k1axq3k.png";
import routeImg from "../../../assets/Gemini_Generated_Image_12o5iz12o5iz12o5.png";
import insuranceImg from "../../../assets/Gemini_Generated_Image_a69yy1a69yy1a69y.png";
import "./style.css";

const features = [
  {
    icon: UserRoundCheck,
    title: "Driver identity & ELD",
    copy: "Verify driver identity and ensure compliance with ELD requirements.",
    imageClass: "feature-driver",
    image: driverImg,
    tag: "IDENTITY",
  },
  {
    icon: Radar,
    title: "Fraud and anomaly detection",
    copy: "Detect suspicious activity, duplicate profiles and prevent fraud in real time.",
    imageClass: "feature-fraud",
    image: fraudImg,
    tag: "RISK INTELLIGENCE",
  },
  {
    icon: Route,
    title: "Freight security and route monitoring",
    copy: "Track loads, monitor routes and prevent deviations before they become costly.",
    imageClass: "feature-route",
    image: routeImg,
    tag: "LIVE MONITORING",
  },
  {
    icon: ShieldCheck,
    title: "Insurance verification",
    copy: "Confirm insurance coverage instantly and reduce uncertainty at booking.",
    imageClass: "feature-insurance",
    image: insuranceImg,
    tag: "COVERAGE",
  },
];

const roadmap = [
  ["Q1 2025", "Driver identity", "& ELD"],
  ["Q2 2025", "Insurance &", "compliance"],
  ["Q3 2025", "Fraud detection", "v1.0"],
  ["Q4 2025", "Route monitoring", "& alerts"],
  ["Q1 2026", "Carrier tools", "integration"],
  ["Q2 2026", "Advanced analytics", "& insights"],
  ["Q3 2026", "Marketplace", "expansion"],
  ["Q4 2026", "Global rollout", ""],
];

const faqs = [
  {
    q: "Is AISAR compliant with FMCSA regulations?",
    a: "AISAR is designed to bring driver, truck, ELD and insurance information into one operational view. Your team can use connected records and source data to support its compliance workflows. Confirm specific regulatory requirements with your compliance advisor.",
  },
  {
    q: "Can I integrate AISAR with my existing systems?",
    a: "AISAR is designed to connect with fleet systems such as ELD providers, carrier software, identity verification services, maps and notification tools. Integration availability depends on the provider and your setup.",
  },
  {
    q: "How does AISAR detect fraud?",
    a: "AISAR brings identity, device, location, ELD and coverage signals together to flag inconsistencies such as duplicate driver profiles, unusual profile switching and location mismatches for human review.",
  },
  {
    q: "Who is AISAR built for?",
    a: "AISAR is designed for trucking companies, freight brokers, drivers and insurance agents who need a clearer, more connected view of people, trucks, policies and loads.",
  },
  {
    q: "Can I see AISAR before getting started?",
    a: "Yes. Request a walkthrough and the AISAR team can demonstrate the platform using workflows relevant to your fleet or freight operation.",
  },
];

const audiences = [
  { icon: Truck, title: "Trucking companies", text: "Drivers, trucks and compliance" },
  { icon: Handshake, title: "Freight brokers", text: "Carrier vetting and load tracking" },
  { icon: UserRound, title: "Drivers", text: "A verified safety record" },
  { icon: ShieldCheck, title: "Insurance agents", text: "Coverage tied to drivers and VINs" },
];

const integrations = [
  { icon: Plug, label: "ELD providers" },
  { icon: House, label: "FMCSA / SAFER" },
  { icon: CreditCard, label: "Carrier software" },
  { icon: UserRoundCheck, label: "Identity verification" },
  { icon: Map, label: "Maps and speed limits" },
  { icon: Bell, label: "Push and SMS" },
];

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="AISAR home" style={{ color: COLORS.primaryText, fontFamily: FONT_FAMILY.heading }}>
      <span className="brand-mark">A</span>
      <span>AISAR</span>
    </a>
  );
}

function Button({ children, secondary = false, href = "#contact" }) {
  return (
    <a
      className={`button ${secondary ? "button-secondary" : ""}`}
      href={href}
      style={{ fontFamily: FONT_FAMILY.sans, fontSize: FONT_SIZE.xs }}
    >
      {children}
      <ArrowRight size={16} />
    </a>
  );
}

function SectionHeading({ eyebrow, title, copy, centered = false }) {
  return (
    <div className={`section-heading ${centered ? "centered" : ""}`}>
      {eyebrow && (
        <span className="eyebrow" style={{ color: COLORS.primaryAccent }}>
          {eyebrow}
        </span>
      )}
      <h2 style={{ fontFamily: FONT_FAMILY.heading }}>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

export default function HomeV2() {
  const [activeAudience, setActiveAudience] = useState("Trucking companies");
  const [openFaq, setOpenFaq] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  const audienceCopy = {
    "Trucking companies": [
      "Run a cleaner, safer fleet.",
      "See which drivers are verified, spot ELD issues and keep compliance, trucks and VINs connected in one place.",
    ],
    "Freight brokers": [
      "Book with greater confidence.",
      "Review carrier, driver, truck and insurance information before assigning a load, then monitor progress along the route.",
    ],
    Drivers: [
      "Build a trusted driver record.",
      "Keep identity, license, ELD and truck details connected so your verified record can follow you across loads.",
    ],
    "Insurance agents": [
      "Verify coverage with context.",
      "Connect policies to the right drivers and VINs, and give partners a clearer view of coverage status.",
    ],
  };

  return (
    <div id="top" className="site-shell" style={{ color: COLORS.primaryText, fontFamily: FONT_FAMILY.sans }}>
      <header className="navbar">
        <div className="container nav-inner">
          <Brand />
          <button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">
            {mobileOpen ? <X /> : <Menu />}
          </button>
          <nav className={mobileOpen ? "nav-links nav-open" : "nav-links"}>
            <a href="#platform" onClick={() => setMobileOpen(false)}>
              Platform <ChevronDown size={12} />
            </a>
            <a href="#solutions" onClick={() => setMobileOpen(false)}>
              Solutions <ChevronDown size={12} />
            </a>
            <a href="#freight" onClick={() => setMobileOpen(false)}>
              Freight security
            </a>
            <a href="#trust" onClick={() => setMobileOpen(false)}>
              Security
            </a>
            <a href="#roadmap" onClick={() => setMobileOpen(false)}>
              Roadmap
            </a>
          </nav>
          <div className="nav-actions">
            <a className="sales-link" href="#contact">
              Contact sales
            </a>
            <a className="signin-link" href="#contact">
              Sign in
            </a>
            <Button>Request a demo</Button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div
            className="hero-backdrop"
            style={{
              backgroundImage: `linear-gradient(90deg, rgba(5,17,37,.98) 0%, rgba(5,17,37,.78) 42%, rgba(5,17,37,.2) 100%), linear-gradient(0deg, #07162e 0%, transparent 38%), url(${heroBg})`,
            }}
          />
          <div className="container hero-content">
            <div className="hero-copy">
              <div className="access-pill">
                <span className="pulse-dot" /> Early access <span>for carriers, brokers and insurers</span>
              </div>
              <h1 style={{ fontFamily: FONT_FAMILY.heading }}>
                The safety and
                <br />
                verification platform
                <br />
                <em style={{ color: COLORS.primaryAccent }}>for trucking.</em>
              </h1>
              <p style={{ color: COLORS.secondaryText }}>
                One verified record for every driver, truck, policy and load.
              </p>
              <div className="hero-buttons">
                <Button>Request a demo</Button>
                <Button secondary href="#platform">
                  <span className="play-icon">▶</span> Explore the platform
                </Button>
              </div>
              <div className="hero-proof">
                <span>
                  <CircleCheck /> Driver verified
                </span>
                <span>
                  <CircleCheck /> ELD synced
                </span>
                <span>
                  <CircleCheck /> Insurance active
                </span>
              </div>
            </div>

            <div className="fleet-widget">
              <div className="widget-top">
                <span>
                  <i /> Fleet overview
                </span>
                <small>Sample data</small>
              </div>
              <div className="stats-grid">
                <div>
                  <small>Verified</small>
                  <strong>1,248</strong>
                </div>
                <div>
                  <small>In transit</small>
                  <strong>362</strong>
                </div>
                <div>
                  <small>Pending</small>
                  <strong>120</strong>
                </div>
                <div>
                  <small>Alerts</small>
                  <strong className="amber">24</strong>
                </div>
              </div>
              <div className="driver-table">
                <div className="table-head">
                  <span>Driver</span>
                  <span>Truck</span>
                  <span>Status</span>
                </div>
                {[
                  ["J. Ramirez", "TRK-214", "Verified", "good"],
                  ["D. Okafor", "TRK-087", "Verified", "good"],
                  ["M. Chen", "TRK-301", "In Transit", "info"],
                  ["S. Patel", "TRK-122", "Pending", "warn"],
                ].map((r) => (
                  <div className="table-row" key={r[0]}>
                    <b>{r[0]}</b>
                    <span>{r[1]}</span>
                    <label className={r[3]}>{r[2]}</label>
                  </div>
                ))}
              </div>
              <div className="widget-glow" />
            </div>

            <div className="pickup-phone">
              <div className="phone-inner">
                <small>Pickup check, load L-1042</small>
                <div className="avatar">
                  <UserRound size={36} />
                </div>
                <b className="face-match">
                  <CircleCheck size={14} /> Face match confirmed
                </b>
                <div className="otp">
                  <span>4</span>
                  <span>8</span>
                  <span>2</span>
                  <span>7</span>
                </div>
                <small>One-time pickup code</small>
                <button type="button">Confirm pickup</button>
              </div>
            </div>
          </div>

          <div className="container audience-strip">
            {audiences.map(({ icon: Icon, title, text }) => (
              <div className="audience-item" key={title}>
                <Icon />
                <div>
                  <b>{title}</b>
                  <small>{text}</small>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="integrations container" id="platform">
          <p>
            Connects with the systems
            <br />
            your fleet already runs
          </p>
          <div className="integration-list">
            {integrations.map(({ icon: Icon, label }) => (
              <div key={label}>
                <Icon />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="comparison section-pad">
          <div className="container">
            <SectionHeading centered eyebrow="ONE CONNECTED PLATFORM" title="Stop checking five systems to trust one load." />
            <div className="compare-grid">
              <div className="compare-card disconnected">
                <span className="mini-label">Today</span>
                <h3>Disconnected records</h3>
                {[
                  "Driver ID checked in one place",
                  "ELD data stored somewhere else",
                  "Insurance kept separately",
                  "Freight tracked in yet another tool",
                ].map((x) => (
                  <div className="compare-line" key={x}>
                    <CircleX />
                    {x}
                  </div>
                ))}
              </div>
              <div className="compare-arrow">
                <ArrowRight />
              </div>
              <div className="compare-card connected">
                <span className="mini-label">With AISAR</span>
                <h3>One connected, verified record</h3>
                {[
                  "Driver linked to ELD, phone and truck",
                  "Coverage confirmed per driver and VIN",
                  "Loads monitored pickup to delivery",
                  "Relationship history",
                ].map((x) => (
                  <div className="compare-line" key={x}>
                    <CircleCheck />
                    {x}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="features-section section-pad" id="solutions">
          <div className="container">
            <SectionHeading
              centered
              eyebrow="POWERFUL FEATURES"
              title="Built for safety, designed for trust."
              copy="A connected view of the people, vehicles, policies and loads that keep freight moving."
            />
            <div className="feature-grid">
              {features.map(({ title, copy, imageClass, image, tag }) => (
                <article className="feature-card" key={title}>
                  <div className={`feature-visual ${imageClass}`}>
                    <img src={image} alt={title} className="feature-visual-img" />
                    <span>{tag}</span>
                  </div>
                  <div className="feature-copy">
                    <h3>{title}</h3>
                    <p>{copy}</p>
                    <a href="#contact">
                      Learn more <ArrowUpRight size={15} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="freight-section section-pad" id="freight">
          <div className="container freight-layout">
            <div>
              <span className="eyebrow">FREIGHT SECURITY</span>
              <h2>
                The right driver at pickup.
                <br />
                The right route all the way.
              </h2>
              <p>
                AISAR confirms the assigned driver at pickup, then watches ELD status, location and route — and alerts the broker if the truck goes off course.
              </p>
            </div>
            <div className="route-card">
              <div className="route-card-head">
                <div>
                  <small>Load L-1042, sample</small>
                  <b>Dallas, TX to Memphis, TN</b>
                </div>
                <span>Route deviation</span>
              </div>
              <div className="route-map">
                <div className="map-grid" />
                <svg viewBox="0 0 600 220" role="img" aria-label="Illustrative route with deviation">
                  <path d="M45 175 C145 160 185 90 290 92 S440 70 550 25" className="route-line" />
                  <path d="M45 175 C145 160 185 90 290 92 S370 110 410 175" className="route-alert" />
                  <circle cx="45" cy="175" r="10" />
                  <circle cx="550" cy="25" r="10" />
                  <circle cx="410" cy="175" r="10" className="alert-point" />
                </svg>
              </div>
              <div className="route-status">
                <span>
                  <small>Driver</small>Verified at pickup
                </span>
                <span>
                  <small>ELD</small>Driving, HOS ok
                </span>
                <span className="route-alert-box">
                  <small>Broker</small>Alert sent
                </span>
              </div>
            </div>
            <div className="process-row">
              {[
                "Load posted|Broker creates it and vets carriers.",
                "Driver assigned|Verified driver, truck and coverage.",
                "Pickup verified|Location, face match and a code.",
                "Live monitoring|ELD, location, hours and speed.",
                "Deviation alert|Broker notified if it goes off route.",
              ].map((s, i) => (
                <div className="process-step" key={s}>
                  <small>0{i + 1}</small>
                  <b>{s.split("|")[0]}</b>
                  <p>{s.split("|")[1]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="trust-section section-pad" id="trust">
          <div className="container">
            <div className="trust-heading">
              <SectionHeading
                eyebrow="SECURITY AND TRUST"
                title="Built for the data you can't afford to get wrong."
                copy="Identity, hours and coverage are sensitive. AISAR handles them with strict controls."
              />
            </div>
            <div className="trust-grid">
              <div>
                <LockKeyhole />
                <h3>Original ELD records, untouched</h3>
                <p>Source data stays as the ELD sent it. AISAR's scores and alerts live in a separate layer.</p>
              </div>
              <div>
                <UserRoundCheck />
                <h3>Role-based access</h3>
                <p>Drivers, carriers, brokers and agents each see only what their role allows.</p>
              </div>
              <div>
                <Clock3 />
                <h3>Full history and audit trail</h3>
                <p>See who linked what to which truck, policy and load at any point in time.</p>
              </div>
              <div>
                <ShieldCheck />
                <h3>People review every flag</h3>
                <p>Risk indicators go to your team for review. Nothing is an automatic accusation.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="capabilities section-pad">
          <div className="container">
            <div className="capabilities-head">
              <SectionHeading eyebrow="EVERYTHING IN ONE PLATFORM" title="13 capabilities. One source of truth." />
              <Button secondary>Book a walkthrough</Button>
            </div>
            <div className="capability-grid">
              {[
                ["Driver registration & identity", "License, face, phone and ELD in one profile."],
                ["ELD integration", "HOS, speed, location, mileage and VIN."],
                ["Safety monitoring & scoring", "Scores from real driving behavior."],
                ["Fraud & anomaly detection", "Duplicate drivers, switching and mismatches."],
                ["Trucking company management", "Drivers, compliance, trucks and maintenance."],
                ["Broker & carrier vetting", "Completeness scores and risk indicators."],
                ["Freight & load management", "Post, request and assign loads."],
                ["Insurance management", "Coverage confirmed per driver and VIN."],
                ["Location & route monitoring", "Phone vs. ELD and route deviations."],
                ["Incident & freight risk intelligence", "Cargo theft linked to who was involved."],
                ["External data integrations", "ELD providers and approved sources."],
                ["Admin dashboard & analytics", "Platform-wide totals and trends."],
                ["Notifications & risk alerts", "The right people, alerted at the right time."],
              ].map(([title, copy]) => (
                <div className="capability-card" key={title}>
                  <i />
                  <div>
                    <b>{title}</b>
                    <p>{copy}</p>
                  </div>
                </div>
              ))}
              <div className="capability-card capability-cta">
                <b>See them working together</b>
                <a href="#contact">
                  Request a demo <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="questions-section section-pad">
          <div className="container questions-layout">
            <div>
              <span className="eyebrow">ANSWERS, NOT GUESSES</span>
              <h2>The questions AISAR answers in seconds.</h2>
              <p>Every one of these used to take calls, spreadsheets and guesswork.</p>
            </div>
            <div className="question-pills">
              {[
                "Is this really the driver who should be in this truck?",
                "Is the driver properly linked to the ELD profile?",
                "Does the driver's location match the truck?",
                "Is the carrier's information complete and consistent?",
                "Is insurance actually tied to this driver and VIN?",
                "Is the shipment following the expected route?",
                "Has this driver, truck, carrier or broker appeared in past incidents?",
              ].map((q) => (
                <div key={q}>
                  <CircleCheck />
                  {q}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="solutions-section section-pad">
          <div className="container">
            <SectionHeading centered eyebrow="SOLUTIONS" title="Built for every side of the load." />
            <div className="audience-tabs">
              {audiences.map((a) => (
                <button
                  type="button"
                  className={activeAudience === a.title ? "active" : ""}
                  key={a.title}
                  onClick={() => setActiveAudience(a.title)}
                >
                  {a.title}
                </button>
              ))}
            </div>
            <div className="audience-detail">
              <div>
                <span className="eyebrow">{activeAudience.toUpperCase()}</span>
                <h3>{audienceCopy[activeAudience][0]}</h3>
                <p>{audienceCopy[activeAudience][1]}</p>
                <Button>Explore this solution</Button>
              </div>
              <div className="detail-points">
                {[
                  "Verified people and business records",
                  "Connected vehicles, policies and loads",
                  "Clear alerts and an auditable history",
                  "One operational view for your team",
                ].map((t) => (
                  <div key={t}>
                    <CircleCheck />
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="roadmap-section section-pad" id="roadmap">
          <div className="container">
            <SectionHeading centered eyebrow="OUR ROADMAP" title="Our 8-phase journey to a safer trucking ecosystem." />
            <div className="roadmap-track">
              <div className="roadmap-line" />
              {roadmap.map(([date, title, sub], i) => (
                <div className="roadmap-item" key={date}>
                  <span className={i === 0 || i === 7 ? "roadmap-dot highlighted" : "roadmap-dot"}>{i + 1}</span>
                  <b>{date}</b>
                  <p>
                    {title}
                    <br />
                    {sub}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="faq-section section-pad" id="faq">
          <div className="container faq-layout">
            <div>
              <span className="eyebrow">FAQ</span>
              <h2>Frequently asked questions</h2>
              <p>Find answers to common questions about AISAR and how it works.</p>
              <a className="text-link" href="#contact">
                Can't find what you need? Talk to our team <ArrowRight size={15} />
              </a>
            </div>
            <div className="faq-list">
              {faqs.map((f, i) => (
                <div className={`faq-item ${openFaq === i ? "faq-open" : ""}`} key={f.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                    aria-expanded={openFaq === i}
                  >
                    <span>{f.q}</span>
                    {openFaq === i ? <X size={18} /> : <Plus size={19} />}
                  </button>
                  {openFaq === i && <p>{f.a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="cta-section container"
          id="contact"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(6,22,46,.98) 0%, rgba(6,22,46,.82) 44%, rgba(6,22,46,.15) 100%), url(${heroBg})`,
          }}
        >
          <div>
            <span className="eyebrow">LET'S MOVE FREIGHT FORWARD</span>
            <h2>See AISAR on your own fleet.</h2>
            <p>Experience the power of verified, connected safety.</p>
            <div className="cta-buttons">
              <Button>Request a demo</Button>
              <Button secondary href="#platform">
                Watch a walkthrough
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <Brand />
            <p>Safer roads. Stronger fleets.</p>
          </div>
          <div>
            <b>Platform</b>
            <a href="#platform">Overview</a>
            <a href="#solutions">Features</a>
            <a href="#platform">Integrations</a>
          </div>
          <div>
            <b>Solutions</b>
            <a href="#solutions">Trucking companies</a>
            <a href="#solutions">Freight brokers</a>
            <a href="#solutions">Insurance agents</a>
          </div>
          <div>
            <b>Resources</b>
            <a href="#faq">FAQ</a>
            <a href="#roadmap">Roadmap</a>
            <a href="#contact">Book a walkthrough</a>
          </div>
          <div>
            <b>Company</b>
            <a href="#trust">About AISAR</a>
            <a href="#contact">Careers</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="socials">
            <a href="#contact" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" className="fill-current" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
            <a href="#contact" aria-label="Instagram">
              <svg viewBox="0 0 24 24" className="fill-current" aria-hidden="true">
                <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
              </svg>
            </a>
            <a href="#contact" aria-label="YouTube">
              <svg viewBox="0 0 24 24" className="fill-current" aria-hidden="true">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} AISAR. All rights reserved.</span>
          <div>
            <a href="#trust">Privacy Policy</a>
            <span>|</span>
            <a href="#trust">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
