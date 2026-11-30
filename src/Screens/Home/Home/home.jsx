import React, { useState } from 'react';
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  Fingerprint,
  MapPin,
  Menu,
  Monitor,
  Plug,
  ShieldAlert,
  ShieldCheck,
  Truck,
  UserCheck,
  X,
  XCircle,
} from 'lucide-react';
import { COLORS, FONT_FAMILY, FONT_SIZE } from '../../../Const/Display';
import { CustomButton } from '../../../CustomComp/CustomButton';
import homev3Bg from '../../../assets/new-bg-image-v3.png';
import operationsImg from '../../../assets/Gemini_Generated_Image_7xmjx7xmjx7xmjx7.png';
import './style.css';

const FLEET_STATS = [
  { label: 'Verified', value: '548', color: '#0f172a' },
  { label: 'In transit', value: '39', color: '#0f172a' },
  { label: 'Pending', value: '12', color: '#0f172a' },
  { label: 'Alerts', value: '5', color: '#f97316' },
];

const FLEET_ROWS = [
  { driver: 'J. Ramirez', truck: 'TRK-115', status: 'Verified', bg: '#dcfce7', color: '#15803d' },
  { driver: 'D. Okafor', truck: 'TRK-382', status: 'Verified', bg: '#dcfce7', color: '#15803d' },
  { driver: 'M. Chen', truck: 'TRK-752', status: 'Pending', bg: '#ffedd5', color: '#c2410c' },
  { driver: 'S. Patel', truck: 'TRK-152', status: 'Pending', bg: '#ffedd5', color: '#c2410c' },
];

const CAPABILITIES = [
  { title: 'Driver registration & identity', icon: Fingerprint },
  { title: 'ELD integration', icon: Plug },
  { title: 'Safety monitoring & history', icon: ShieldCheck },
  { title: 'Fraud & anomaly detection', icon: ShieldAlert },
  { title: 'Trucking company verify & onboarding', icon: Truck },
  { title: 'End-to-end management', icon: FileCheck2 },
  { title: 'Location & badge check', icon: MapPin },
  { title: 'External data integrations', icon: Monitor },
  { title: 'Admin dashboard & analytics', icon: UserCheck },
];

const SOLUTION_TABS = [
  {
    id: 'Trucking companies',
    heading: 'Run a cleaner, safer fleet.',
    copy: 'See which drivers are permitted, track ELD behaviors, what has and hasn’t registered, and keep compliance, trucks and carriers in one place.',
  },
  {
    id: 'Freight brokers',
    heading: 'Book every load with confidence.',
    copy: 'Verify carrier, driver, truck, and insurance records before dispatch and monitor route compliance from pickup to delivery.',
  },
  {
    id: 'Drivers',
    heading: 'Carry one verified safety record.',
    copy: 'Keep your license, face match, ELD, and truck assignments connected so your verified profile moves with you.',
  },
  {
    id: 'Insurance agents',
    heading: 'Confirm coverage per driver and VIN.',
    copy: 'Attach policies directly to drivers and VINs so carriers and brokers see live, verified coverage status.',
  },
];

const ROADMAP_STEPS = [
  { label: 'Discovery', detail: 'Mapping carrier, broker, and insurer verification workflows.' },
  { label: 'Development', detail: 'Building core driver identity, ELD sync, and policy linking.' },
  { label: 'Testing', detail: 'Validating fraud detection and route deviation alerts.' },
  { label: 'Pilot', detail: 'Live fleet trials with early-access carriers and brokers.' },
  { label: 'Launch', detail: 'General availability for North American trucking fleets.' },
  { label: 'Scale', detail: 'Expanding ELD, TMS, and insurance carrier integrations.' },
  { label: 'Optimize', detail: 'AI-driven risk scoring and automated compliance audits.' },
  { label: 'Global', detail: 'Cross-border freight security and international rollout.' },
];

const FAQ_ITEMS = [
  {
    q: 'Is this really the driver who should be in this truck?',
    a: 'AISAR verifies driver identity with license scan, face match, and a one-time pickup code tied to the assigned truck and load.',
  },
  {
    q: "Does the driver's location match the truck?",
    a: 'AISAR continuously compares mobile device GPS against ELD truck telemetry to flag location mismatches in real time.',
  },
  {
    q: 'Is insurance actually tied to this driver and VIN?',
    a: 'Yes. Insurance agents attach policies directly to specific drivers and VINs, and brokers see live confirmed coverage before booking.',
  },
  {
    q: 'Has this driver, truck, carrier or broker appeared in past incidents?',
    a: 'AISAR maintains a connected relationship and incident history across drivers, trucks, carriers, and brokers for human review.',
  },
];

function AisarLogo({ darkText = false }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className="flex h-7 w-7 items-center justify-center rounded-lg"
        style={{ backgroundColor: COLORS.primaryAccent }}
        aria-hidden="true"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M4 20L8.5 4H15.5L20 20H4Z" fill={COLORS.primaryBg} />
          <path d="M12 6.5V9.5M12 12.5V15.5M12 18V19.5" stroke={COLORS.primaryAccent} strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
      <span
        className="text-base font-bold tracking-[0.2em] uppercase"
        style={{ color: darkText ? '#0f172a' : COLORS.primaryText, fontFamily: FONT_FAMILY.heading }}
      >
        AISAR
      </span>
    </div>
  );
}

export default function HomeV3() {
  const [activeTab, setActiveTab] = useState('Trucking companies');
  const [openFaq, setOpenFaq] = useState(null);
  const [activePhase, setActivePhase] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentSolution = SOLUTION_TABS.find((t) => t.id === activeTab) || SOLUTION_TABS[0];

  return (
    <div className="homev3-root">
      {/* Top Navbar */}
      <header className="homev3-nav sticky top-0 z-50">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between px-6 py-3.5">
          <AisarLogo />
          <nav className="hidden items-center gap-7 text-sm font-medium lg:flex" style={{ color: COLORS.secondaryText }}>
            <a href="#why" className="flex items-center gap-1 hover:text-white">
              Platform <ChevronDown className="h-3.5 w-3.5" />
            </a>
            <a href="#solutions" className="flex items-center gap-1 hover:text-white">
              Solutions <ChevronDown className="h-3.5 w-3.5" />
            </a>
            <a href="#freight" className="hover:text-white">Freight security</a>
            <a href="#insurance" className="hover:text-white">Security</a>
            <a href="#roadmap" className="hover:text-white">Roadmap</a>
          </nav>
          <div className="flex items-center gap-3">
            <CustomButton className="!w-auto !px-5 !py-2.5 !text-xs">Request a demo</CustomButton>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/70 text-slate-200 lg:hidden"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <nav className="flex flex-col gap-3 border-t border-slate-800 bg-[#07162e] px-6 py-4 text-sm font-medium lg:hidden" style={{ color: COLORS.secondaryText }}>
            <a href="#why" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Platform</a>
            <a href="#solutions" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Solutions</a>
            <a href="#freight" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Freight security</a>
            <a href="#insurance" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Security</a>
            <a href="#roadmap" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Roadmap</a>
          </nav>
        )}
      </header>

      {/* Hero Section */}
      <section className="homev3-dark-section flex min-h-[calc(100vh-64px)] flex-col justify-center pb-14 pt-12">
        <div className="mx-auto max-w-[1380px] px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-[11px]">
                <span className="font-semibold" style={{ color: COLORS.primaryAccent }}>Early access</span>
                <span style={{ color: COLORS.secondaryText }}>for carriers, brokers and insurers</span>
              </div>

              <h1
                className="mb-5 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
                style={{ fontFamily: FONT_FAMILY.heading, color: COLORS.primaryText }}
              >
                The safety and verification platform{' '}
                <span style={{ color: COLORS.primaryAccent }}>for trucking.</span>
              </h1>

              <p className="mb-8 max-w-lg text-base leading-relaxed sm:text-lg" style={{ color: COLORS.secondaryText }}>
                One verified record for every driver, truck, policy and load.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <CustomButton className="!w-auto !px-5 !py-2.5 !text-xs">Request a demo</CustomButton>
                <CustomButton variant="outline" className="!w-auto !px-5 !py-2.5 !text-xs">
                  Explore the platform
                </CustomButton>
              </div>
            </div>

            {/* Right Floating Fleet Overview + Phone */}
            <div className="relative lg:col-span-6">
              <div className="rounded-2xl bg-white p-5 text-slate-900 shadow-2xl sm:mr-14">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Fleet overview
                  </div>
                  <span className="text-[11px] font-medium text-sky-600">View all →</span>
                </div>

                <div className="mb-4 grid grid-cols-4 gap-2">
                  {FLEET_STATS.map((s) => (
                    <div key={s.label} className="rounded-xl border border-slate-100 bg-slate-50 p-2.5">
                      <div className="text-[10px] text-slate-500">{s.label}</div>
                      <div className="text-base font-bold" style={{ color: s.color }}>{s.value}</div>
                    </div>
                  ))}
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-100">
                  <div className="grid grid-cols-3 bg-slate-50 px-3 py-1.5 text-[10px] font-semibold text-slate-400">
                    <span>Driver</span>
                    <span>Truck</span>
                    <span className="text-right">Status</span>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {FLEET_ROWS.map((row) => (
                      <div key={row.truck} className="grid grid-cols-3 items-center px-3 py-2 text-xs">
                        <span className="font-semibold text-slate-800">{row.driver}</span>
                        <span className="text-slate-500">{row.truck}</span>
                        <div className="flex justify-end">
                          <span
                            className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                            style={{ backgroundColor: row.bg, color: row.color }}
                          >
                            {row.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Overlapping Mobile Phone */}
              <div className="homev3-phone mt-6 w-44 p-1.5 sm:absolute sm:-bottom-6 sm:right-0 sm:mt-0">
                <div className="rounded-[20px] bg-white px-3 py-3.5 text-center text-slate-900">
                  <p className="mb-2 text-[9px] font-semibold text-slate-500">Pickup check, load L-1042</p>
                  <div className="mx-auto mb-1.5 flex h-10 w-10 items-center justify-center rounded-full bg-sky-50 text-sky-600">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <div className="mb-2 flex items-center justify-center gap-1 text-[9px] font-semibold text-emerald-600">
                    <CheckCircle2 className="h-3 w-3" /> Face match confirmed
                  </div>
                  <div className="mb-1 flex justify-center gap-1">
                    {['4', '8', '2', '7'].map((d, i) => (
                      <span key={i} className="flex h-6 w-6 items-center justify-center rounded border border-slate-200 bg-slate-50 text-[11px] font-bold">
                        {d}
                      </span>
                    ))}
                  </div>
                  <p className="mb-2.5 text-[8px] text-slate-400">One-time pickup code</p>
                  <button type="button" className="w-full rounded-lg bg-slate-900 py-1.5 text-[10px] font-semibold text-white">
                    Confirm pickup
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Proof Pills */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            {['Driver verified', 'ELD synced', 'Insurance active', 'On planned route'].map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/70 bg-slate-800/60 px-3.5 py-1.5 text-[11px] text-slate-200"
              >
                <CheckCircle2 className="h-3.5 w-3.5" style={{ color: COLORS.primaryAccent }} />
                {item}
              </span>
            ))}
          </div>

          {/* White-to-Truck Hero Banner Card */}
          <div
            className="homev3-hero-banner mt-8 rounded-2xl p-8 sm:p-10"
            style={{ backgroundImage: `url(${homev3Bg})` }}
          >
            <div className="homev3-hero-banner-overlay" />
            <div className="relative z-10 max-w-md">
              <AisarLogo darkText />
              <h2 className="mt-4 text-3xl font-bold leading-snug text-slate-900 sm:text-4xl">
                Smarter verification.
                <br />
                Safer roads.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Built for a safer, more transparent transportation ecosystem.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why AISAR / Comparison Section (Light) */}
      <section id="why" className="homev3-light-section py-16">
        <div className="mx-auto max-w-[1380px] px-6">
          <div className="mb-10 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-sky-600">Why AISAR?</p>
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl" style={{ fontFamily: FONT_FAMILY.heading }}>
              Stop checking five systems to trust one load.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Today */}
            <div className="homev3-light-card rounded-2xl p-6">
              <span className="text-[11px] font-semibold text-slate-500">Today</span>
              <h3 className="mb-4 mt-1 text-lg font-bold text-slate-900">Disconnected records</h3>
              <ul className="space-y-2.5">
                {[
                  'Driver ID checked in one place',
                  'ELD data stored somewhere else',
                  'Insurance kept separately',
                  'Freight tracked in yet another tool',
                ].map((text) => (
                  <li key={text} className="flex items-center gap-2.5 rounded-lg bg-white px-3.5 py-2.5 text-xs text-slate-600 shadow-xs">
                    <XCircle className="h-4 w-4 shrink-0 text-slate-400" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* With AISAR */}
            <div className="homev3-dark-card rounded-2xl p-6">
              <span className="text-[11px] font-semibold" style={{ color: COLORS.primaryAccent }}>With AISAR</span>
              <h3 className="mb-4 mt-1 text-lg font-bold text-white">One connected, verified record</h3>
              <ul className="space-y-2.5">
                {[
                  'Driver linked to ELD, phone and truck',
                  'Coverage confirmed per driver and VIN',
                  'Loads monitored from pickup to delivery',
                  'History kept for every relationship',
                ].map((text) => (
                  <li key={text} className="flex items-center gap-2.5 rounded-lg bg-slate-800/70 px-3.5 py-2.5 text-xs text-slate-100">
                    <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: COLORS.primaryAccent }} />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Driver Identity & ELD Section (Light) */}
      <section className="homev3-light-section border-t border-slate-100 py-16">
        <div className="mx-auto grid max-w-[1380px] items-center gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-sky-600">
              Driver identity and ELD
            </p>
            <h2 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl" style={{ fontFamily: FONT_FAMILY.heading }}>
              Know the person behind every log.
            </h2>
            <p className="mb-6 text-sm leading-relaxed text-slate-600 sm:text-base">
              License, face, phone and ELD identity in one profile that links the driver to every truck and load.
            </p>
            <ul className="space-y-3 text-sm text-slate-700">
              {[
                'License scan and face match at sign-up',
                'Original ELD records kept untouched',
                'Safety score from real driving behavior',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-sky-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-100 text-sky-700">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">J. Ramirez</div>
                    <div className="text-[10px] text-slate-400">driver_profile_verified</div>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                  Verified
                </span>
              </div>

              <div className="mb-4 grid grid-cols-2 gap-2.5 text-xs">
                {[
                  ['License', 'Matched to face'],
                  ['ELD status', 'Linked'],
                  ['Assigned truck', 'TRK-214'],
                  ['Status', 'Ready to assign'],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-lg bg-slate-50 p-2.5">
                    <div className="text-[10px] text-slate-400">{k}</div>
                    <div className="font-semibold text-slate-800">{v}</div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-slate-50 p-3">
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700">Safety score</span>
                  <span className="font-bold text-sky-600">94 / 100</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full w-[94%] rounded-full bg-sky-500" />
                </div>
                <div className="mt-2 flex justify-between text-[10px] text-slate-400">
                  <span>Speeding: 0</span>
                  <span>Hard braking: 1</span>
                  <span>HOS compliant</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Freight Security Section (Dark) */}
      <section id="freight" className="homev3-dark-section py-16">
        <div className="mx-auto max-w-[1380px] px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider" style={{ color: COLORS.primaryAccent }}>
                Freight security
              </p>
              <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl" style={{ fontFamily: FONT_FAMILY.heading }}>
                The right driver at pickup. The right route all the way.
              </h2>
              <p className="text-sm leading-relaxed sm:text-base" style={{ color: COLORS.secondaryText }}>
                AISAR confirms the assigned driver at pickup, then watches ELD status, location and route—and alerts the broker if the truck goes off-course.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="homev3-route-card rounded-2xl p-5">
                <div className="mb-3 flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-sky-300">Route monitoring</span>
                  <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300">
                    Alert active
                  </span>
                </div>
                <div className="homev3-map-grid relative h-40 overflow-hidden rounded-xl border border-sky-500/20 bg-slate-950/60">
                  <svg viewBox="0 0 400 150" className="h-full w-full">
                    <path d="M30 120 C110 110, 150 60, 220 65 S320 45, 370 25" fill="none" stroke="#38bdf8" strokeWidth="3" />
                    <path d="M220 65 C255 70, 280 95, 305 120" fill="none" stroke="#f97316" strokeWidth="2.5" strokeDasharray="5 5" />
                    <circle cx="30" cy="120" r="5" fill="#38bdf8" />
                    <circle cx="370" cy="25" r="5" fill="#38bdf8" />
                    <circle cx="305" cy="120" r="6" fill="#f97316" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {['Load posted', 'Driver assigned', 'Pickup verified', 'Deviation alert'].map((step) => (
              <div
                key={step}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-700/60 bg-slate-800/40 px-3 py-2.5 text-xs text-slate-200"
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: COLORS.primaryAccent }} />
                {step}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance Verification Section (Light) */}
      <section id="insurance" className="homev3-light-section py-16">
        <div className="mx-auto grid max-w-[1380px] items-center gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-sky-600">
              Insurance verification
            </p>
            <h2 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl" style={{ fontFamily: FONT_FAMILY.heading }}>
              Coverage you can confirm, not just assume.
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Agents attach policies to drivers and VINs, carriers accept them, and brokers see the live status before they book.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-6">
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-800">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-100 text-[11px] font-bold text-sky-700">1</span>
              Agent submits the policy
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-800">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-100 text-[11px] font-bold text-sky-700">2</span>
              Trucking company accepts
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-[#07162e] px-4 py-3 text-xs font-semibold text-white shadow-md">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-400 text-[11px] font-bold text-slate-950">3</span>
              Broker sees confirmed coverage
            </div>
          </div>
        </div>
      </section>

      {/* 13 Capabilities Section (Light) */}
      <section className="homev3-light-section border-t border-slate-100 py-16">
        <div className="mx-auto max-w-[1380px] px-6">
          <h2 className="mb-8 text-center text-3xl font-bold text-slate-900 sm:text-4xl" style={{ fontFamily: FONT_FAMILY.heading }}>
            13 capabilities. One source of truth.
          </h2>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="flex items-center gap-3 rounded-xl border border-sky-100 bg-sky-50/60 px-4 py-3.5 text-xs font-semibold text-slate-800 transition duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md"
                >
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-600">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span>{cap.title}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <a
              href="#cta"
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#07162e] px-4 py-3 text-xs font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#0d2244] hover:shadow-md"
            >
              <Bell className="h-4 w-4" style={{ color: COLORS.primaryAccent }} />
              Notifications & risk alerts
            </a>
            <a href="#cta" className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 hover:text-sky-700">
              See them working together <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Solutions Tabs Section (Dark) */}
      <section id="solutions" className="homev3-dark-section py-16">
        <div className="mx-auto max-w-[1380px] px-6">
          <h2 className="mb-6 text-center text-3xl font-bold text-white sm:text-4xl" style={{ fontFamily: FONT_FAMILY.heading }}>
            Built for every side of the load.
          </h2>

          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {SOLUTION_TABS.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className="rounded-full px-4 py-1.5 text-xs font-semibold transition"
                  style={{
                    backgroundColor: active ? COLORS.primaryAccent : 'rgba(30, 41, 59, 0.7)',
                    color: active ? COLORS.buttonTextDark : COLORS.secondaryText,
                  }}
                >
                  {tab.id}
                </button>
              );
            })}
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h3 className="mb-3 text-2xl font-bold text-white sm:text-3xl">{currentSolution.heading}</h3>
              <p className="mb-6 text-sm leading-relaxed sm:text-base" style={{ color: COLORS.secondaryText }}>
                {currentSolution.copy}
              </p>
              <CustomButton className="!w-auto !px-5 !py-2.5 !text-xs">Request a demo</CustomButton>
            </div>
            <div className="lg:col-span-6">
              <div className="homev3-route-card rounded-2xl p-5">
                <div className="mb-3 flex items-center justify-between text-[11px] text-slate-300">
                  <span>AISAR Operations</span>
                  <span style={{ color: COLORS.primaryAccent }}>Live sync</span>
                </div>
                <div className="overflow-hidden rounded-xl border border-sky-500/20 bg-slate-950/50">
                  <img
                    src={operationsImg}
                    alt="AISAR Operations"
                    className="h-80 w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap Section (Dark) */}
      <section id="roadmap" className="homev3-dark-section border-t border-slate-800/70 py-16">
        <div className="mx-auto max-w-[1380px] px-6 text-center">
          <h2 className="mb-2 text-3xl font-bold text-white sm:text-4xl" style={{ fontFamily: FONT_FAMILY.heading }}>
            Rolling out in eight phases.
          </h2>
          <p className="mb-10 text-sm" style={{ color: COLORS.secondaryText }}>
            Real-time background illustrated as a sequence of steps.
          </p>

          <div className="relative grid grid-cols-4 gap-4 sm:grid-cols-8">
            <div className="absolute left-4 right-4 top-2.5 hidden h-0.5 bg-sky-500/30 sm:block" />
            {ROADMAP_STEPS.map((step, idx) => {
              const isActive = idx === activePhase;
              return (
                <button
                  key={step.label}
                  type="button"
                  onClick={() => setActivePhase(idx)}
                  className="relative flex cursor-pointer flex-col items-center focus:outline-none"
                >
                  <div
                    className={`relative z-10 mb-2 flex h-5 w-5 items-center justify-center rounded-full border-2 transition ${
                      isActive ? 'homev3-roadmap-active' : 'hover:scale-110'
                    }`}
                    style={{
                      borderColor: COLORS.primaryAccent,
                      backgroundColor: isActive ? COLORS.primaryAccent : '#07162e',
                    }}
                  >
                    {isActive && <span className="h-2 w-2 rounded-full bg-[#07162e]" />}
                  </div>
                  <span className={`text-xs font-medium ${isActive ? 'text-white' : 'text-slate-400'}`}>
                    {step.label}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-6 text-xs sm:text-sm" style={{ color: COLORS.primaryAccent }}>
            {ROADMAP_STEPS[activePhase].detail}
          </p>
        </div>
      </section>

      {/* FAQ Section (Dark) */}
      <section className="homev3-dark-section py-16">
        <div className="mx-auto max-w-[1380px] px-6">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold text-white sm:text-4xl" style={{ fontFamily: FONT_FAMILY.heading }}>
                Questions, answered.
              </h2>
              <p className="mt-1.5 text-sm" style={{ color: COLORS.secondaryText }}>
                Can’t find what you need? Our team will walk you through it.
              </p>
            </div>
            <CustomButton variant="outline" className="!w-auto !px-4 !py-2 !text-xs">
              View All
            </CustomButton>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="homev3-faq-item rounded-xl">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between px-5 py-3.5 text-left text-xs font-medium text-white sm:text-sm"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      style={{ color: COLORS.primaryAccent }}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs leading-relaxed" style={{ color: COLORS.secondaryText }}>
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section id="cta" className="homev3-dark-section pb-16">
        <div className="mx-auto max-w-[1380px] px-6">
          <div className="homev3-cta-banner rounded-2xl" style={{ backgroundImage: `url(${homev3Bg})` }}>
            <div className="homev3-cta-overlay px-8 py-12 sm:px-10">
              <h2 className="mb-2 text-3xl font-bold text-white sm:text-4xl" style={{ fontFamily: FONT_FAMILY.heading }}>
                See AISAR on your own fleet.
              </h2>
              <p className="mb-6 max-w-md text-sm sm:text-base" style={{ color: COLORS.secondaryText }}>
                Tell us how you work and we’ll set up a custom walkthrough.
              </p>
              <CustomButton
                className="!w-auto !px-5 !py-2.5 !text-xs"
                iconRight={<ArrowRight className="h-3.5 w-3.5" />}
              >
                Request a demo
              </CustomButton>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-[#061329] py-12">
        <div className="mx-auto max-w-[1380px] px-6">
          <div className="mb-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <AisarLogo />
              <p className="mt-2.5 text-xs" style={{ color: COLORS.secondaryText }}>
                Safer Roads. Stronger Fleet.
              </p>
            </div>
            <div className="lg:col-span-2">
              <h4 className="mb-3 text-xs font-semibold text-white">Quick Links</h4>
              <ul className="space-y-2 text-xs" style={{ color: COLORS.secondaryText }}>
                <li><a href="#why" className="hover:text-white">Platform</a></li>
                <li><a href="#solutions" className="hover:text-white">Solutions</a></li>
                <li><a href="#roadmap" className="hover:text-white">Roadmap</a></li>
                <li><a href="#freight" className="hover:text-white">Security</a></li>
              </ul>
            </div>
            <div className="lg:col-span-3">
              <h4 className="mb-3 text-xs font-semibold text-white">Resources</h4>
              <ul className="space-y-2 text-xs" style={{ color: COLORS.secondaryText }}>
                <li><a href="#why" className="hover:text-white">Documentation</a></li>
                <li><a href="#cta" className="hover:text-white">Support</a></li>
                <li><a href="#why" className="hover:text-white">Blog</a></li>
                <li><a href="#cta" className="hover:text-white">FAQs</a></li>
              </ul>
            </div>
            <div className="lg:col-span-3">
              <h4 className="mb-3 text-xs font-semibold text-white">Company</h4>
              <ul className="space-y-2 text-xs" style={{ color: COLORS.secondaryText }}>
                <li><a href="#why" className="hover:text-white">About Us</a></li>
                <li><a href="#cta" className="hover:text-white">Careers</a></li>
                <li><a href="#cta" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-[11px] sm:flex-row" style={{ color: COLORS.secondaryText }}>
            <span>© 2025 AISAR. All rights reserved.</span>
            <div className="flex gap-4">
              <a href="#cta" className="hover:text-white">Privacy</a>
              <a href="#cta" className="hover:text-white">Terms</a>
              <a href="#cta" className="hover:text-white">Security</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
