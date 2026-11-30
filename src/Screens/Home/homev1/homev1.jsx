import React, { useState } from 'react';
import {
  ArrowRight,
  Bell,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  AlertTriangle,
  FileCheck2,
  MapPin,
  PlayCircle,
  Plug,
  Plus,
  Minus,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Truck,
  UserCheck,
  Users,
  XCircle,
  Monitor,
  Route,
  Fingerprint,
} from 'lucide-react';
import { COLORS, FONT_FAMILY, FONT_SIZE } from '../../../Const/Display';
import { CustomButton } from '../../../CustomComp/CustomButton';
import heroBg from '../../../assets/homev1-background-image.png';
import './style.css';

const FLEET_STATS = [
  { label: 'Verified', value: '1,248', icon: CheckCircle2, color: '#68C8F0' },
  { label: 'In transit', value: '362', icon: Truck, color: '#60A5FA' },
  { label: 'Pending', value: '120', icon: Clock, color: '#94A3B8' },
  { label: 'Alerts', value: '24', icon: AlertTriangle, color: '#F97316' },
];

const FLEET_ROWS = [
  { driver: 'J. Ramirez', truck: 'TRK-214', status: 'Verified', badgeBg: 'rgba(16, 185, 129, 0.16)', badgeColor: '#34D399', badgeBorder: 'rgba(52, 211, 153, 0.35)' },
  { driver: 'D. Okafor', truck: 'TRK-087', status: 'Verified', badgeBg: 'rgba(16, 185, 129, 0.16)', badgeColor: '#34D399', badgeBorder: 'rgba(52, 211, 153, 0.35)' },
  { driver: 'M. Chen', truck: 'TRK-301', status: 'In Transit', badgeBg: 'rgba(104, 200, 240, 0.16)', badgeColor: '#68C8F0', badgeBorder: 'rgba(104, 200, 240, 0.35)' },
  { driver: 'S. Patel', truck: 'TRK-122', status: 'Pending', badgeBg: 'rgba(249, 115, 22, 0.16)', badgeColor: '#FB923C', badgeBorder: 'rgba(251, 146, 60, 0.35)' },
];

const AUDIENCE_ITEMS = [
  { label: 'Trucking companies', icon: Truck },
  { label: 'Freight brokers', icon: Users },
  { label: 'Drivers', icon: UserCheck },
  { label: 'Insurance agents', icon: ShieldCheck },
];

const INTEGRATIONS = [
  { label: 'ELD providers', icon: Plug },
  { label: 'FMCSA / SAFER', icon: Building2 },
  { label: 'Carrier software', icon: Monitor },
  { label: 'Identity verification', icon: UserCheck },
  { label: 'Maps and speed limits', icon: MapPin },
  { label: 'Push and SMS', icon: Bell },
];

const DISCONNECTED_ITEMS = [
  'Driver ID checked in one place',
  'ELD data stored somewhere else',
  'Insurance kept separately',
  'Freight tracked in yet another tool',
];

const CONNECTED_ITEMS = [
  'Driver linked to ELD, phone and truck',
  'Coverage confirmed per driver and VIN',
  'Loads monitored pickup to delivery',
  'Relationship history',
];

const FEATURES = [
  {
    title: 'Driver identity and ELD',
    description: 'Verify driver identity and ensure compliance with ELD requirements.',
    icon: Fingerprint,
    accent: '#68C8F0',
  },
  {
    title: 'Fraud and anomaly detection',
    description: 'Detect suspicious activity and prevent fraud in real time.',
    icon: ShieldAlert,
    accent: '#38BDF8',
  },
  {
    title: 'Freight security and route monitoring',
    description: 'Track loads, monitor routes and prevent deviations.',
    icon: Route,
    accent: '#68C8F0',
  },
  {
    title: 'Insurance verification',
    description: 'Confirm insurance coverage instantly and reduce risk.',
    icon: FileCheck2,
    accent: '#38BDF8',
  },
];

const ROADMAP_PHASES = [
  { step: 1, quarter: 'Q1 2025', title: 'Driver identity & ELD' },
  { step: 2, quarter: 'Q2 2025', title: 'Insurance & compliance' },
  { step: 3, quarter: 'Q3 2025', title: 'Fraud detection v1.0' },
  { step: 4, quarter: 'Q4 2025', title: 'Route monitoring & alerts' },
  { step: 5, quarter: 'Q1 2026', title: 'Carrier tools integration' },
  { step: 6, quarter: 'Q2 2026', title: 'Advanced analytics & insights' },
  { step: 7, quarter: 'Q3 2026', title: 'Marketplace expansion' },
  { step: 8, quarter: 'Q4 2026', title: 'Global rollout' },
];

const FAQ_ITEMS = [
  {
    question: 'Is AISAR compliant with FMCSA regulations?',
    answer:
      'Yes. AISAR aligns with FMCSA and SAFER verification standards, maintaining auditable driver, ELD, and carrier compliance records.',
  },
  {
    question: 'Can I integrate AISAR with my existing systems?',
    answer:
      'AISAR connects out of the box with major ELD providers, TMS/carrier software, identity verification APIs, and SMS/push notification channels.',
  },
  {
    question: 'How does AISAR detect fraud?',
    answer:
      'AISAR cross-references driver biometrics, ELD telemetry, VINs, and route GPS in real time to flag spoofing, double-brokering, and unauthorized deviations.',
  },
];

const FOOTER_COLUMNS = [
  {
    heading: 'Platform',
    links: ['Overview', 'Features', 'Integrations'],
  },
  {
    heading: 'Solutions',
    links: ['Trucking Companies', 'Freight Brokers', 'Insurance Agents'],
  },
  {
    heading: 'Resources',
    links: ['Documentation', 'Blog', 'Help Center'],
  },
  {
    heading: 'Company',
    links: ['About Us', 'Careers', 'Contact'],
  },
];

function AisarLogoMark({ size = 28 }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className="flex items-center justify-center rounded-lg"
        style={{
          width: size,
          height: size,
          backgroundColor: COLORS.primaryAccent,
          boxShadow: `0 0 16px ${COLORS.cardGlow}`,
        }}
        aria-hidden="true"
      >
        <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="none">
          <path d="M4 20L8.5 4H15.5L20 20H4Z" fill={COLORS.primaryBg} />
          <path
            d="M12 6.5V9.5M12 12.5V15.5M12 18V19.5"
            stroke={COLORS.primaryAccent}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <span
        className="font-bold tracking-[0.22em] uppercase"
        style={{
          color: COLORS.primaryText,
          fontFamily: FONT_FAMILY.heading,
          fontSize: FONT_SIZE.base,
        }}
      >
        AISAR
      </span>
    </div>
  );
}

export default function HomeV1() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq((prev) => (prev === index ? null : index));
  };

  return (
    <div className="homev1-root">
      {/* Top Navigation */}
      <header className="homev1-nav sticky top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          <a href="#top" className="focus:outline-none">
            <AisarLogoMark />
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            <a
              href="#platform"
              className="flex items-center gap-1 text-xs font-medium transition-colors hover:text-white"
              style={{ color: COLORS.secondaryText }}
            >
              Platform <ChevronDown className="h-3.5 w-3.5 opacity-70" />
            </a>
            <a
              href="#solutions"
              className="flex items-center gap-1 text-xs font-medium transition-colors hover:text-white"
              style={{ color: COLORS.secondaryText }}
            >
              Solutions <ChevronDown className="h-3.5 w-3.5 opacity-70" />
            </a>
            <a
              href="#features"
              className="text-xs font-medium transition-colors hover:text-white"
              style={{ color: COLORS.secondaryText }}
            >
              Freight security
            </a>
            <a
              href="#features"
              className="text-xs font-medium transition-colors hover:text-white"
              style={{ color: COLORS.secondaryText }}
            >
              Security
            </a>
            <a
              href="#roadmap"
              className="text-xs font-medium transition-colors hover:text-white"
              style={{ color: COLORS.secondaryText }}
            >
              Roadmap
            </a>
            <a
              href="#cta"
              className="text-xs font-medium transition-colors hover:text-white"
              style={{ color: COLORS.secondaryText }}
            >
              Contact sales
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="#signin"
              className="text-xs font-medium transition-colors hover:text-white"
              style={{ color: COLORS.primaryText }}
            >
              Sign in
            </a>
            <CustomButton
              className="!w-auto !px-4 !py-2 !text-xs"
              iconRight={<ArrowRight className="h-3.5 w-3.5" />}
            >
              Request a demo
            </CustomButton>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="top"
        className="homev1-hero relative pb-14 pt-12 lg:pt-16"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="homev1-hero-overlay" />

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div
                className="mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium"
                style={{
                  background: 'rgba(104, 200, 240, 0.12)',
                  border: '1px solid rgba(104, 200, 240, 0.3)',
                  color: COLORS.primaryText,
                }}
              >
                <Sparkles className="h-3.5 w-3.5" style={{ color: COLORS.primaryAccent }} />
                <span>
                  <strong style={{ color: COLORS.primaryAccent }}>Early access</strong> for carriers, brokers and insurers
                </span>
              </div>

              <h1
                className="mb-5 text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl"
                style={{ fontFamily: FONT_FAMILY.heading, color: COLORS.primaryText }}
              >
                The safety and verification platform{' '}
                <span style={{ color: COLORS.primaryAccent }}>for trucking.</span>
              </h1>

              <p
                className="mb-8 max-w-md text-base leading-relaxed"
                style={{ color: COLORS.secondaryText }}
              >
                One verified record for every driver, truck, policy and load.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <CustomButton
                  className="!w-auto !px-6 !py-3"
                  iconRight={<ArrowRight className="h-4 w-4" />}
                >
                  Request a demo
                </CustomButton>
                <CustomButton
                  variant="outline"
                  className="!w-auto !px-6 !py-3"
                  icon={<PlayCircle className="h-4 w-4" style={{ color: COLORS.primaryAccent }} />}
                >
                  Explore the platform
                </CustomButton>
              </div>
            </div>

            {/* Right Floating Mockups */}
            <div className="relative lg:col-span-6">
              {/* Fleet Overview Card */}
              <div className="homev1-glass-card rounded-2xl p-5 sm:mr-14">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span className="text-xs font-semibold text-white">Fleet Overview</span>
                  </div>
                  <button
                    type="button"
                    className="flex items-center gap-1 text-[11px] font-medium transition-colors hover:text-white"
                    style={{ color: COLORS.secondaryText }}
                  >
                    View all <ArrowRight className="h-3 w-3" />
                  </button>
                </div>

                {/* 4 KPI Boxes */}
                <div className="mb-4 grid grid-cols-4 gap-2.5">
                  {FLEET_STATS.map((stat) => {
                    const Icon = stat.icon;
                    return (
                      <div
                        key={stat.label}
                        className="rounded-xl p-2.5"
                        style={{
                          background: 'rgba(30, 41, 59, 0.65)',
                          border: '1px solid rgba(148, 163, 184, 0.12)',
                        }}
                      >
                        <Icon className="mb-1.5 h-3.5 w-3.5" style={{ color: stat.color }} />
                        <div className="text-[10px]" style={{ color: COLORS.secondaryText }}>
                          {stat.label}
                        </div>
                        <div
                          className="text-sm font-bold"
                          style={{ color: stat.label === 'Alerts' ? stat.color : COLORS.primaryText }}
                        >
                          {stat.value}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Driver Table */}
                <div className="overflow-hidden rounded-xl border border-slate-700/40 bg-slate-900/40">
                  <div
                    className="grid grid-cols-3 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider"
                    style={{ color: COLORS.secondaryText }}
                  >
                    <span>Driver</span>
                    <span>Truck</span>
                    <span className="text-right">Status</span>
                  </div>
                  <div className="divide-y divide-slate-800/70">
                    {FLEET_ROWS.map((row) => (
                      <div key={row.truck} className="grid grid-cols-3 items-center px-3 py-2 text-xs">
                        <span className="font-medium text-white">{row.driver}</span>
                        <span style={{ color: COLORS.secondaryText }}>{row.truck}</span>
                        <div className="flex justify-end">
                          <span
                            className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                            style={{
                              backgroundColor: row.badgeBg,
                              color: row.badgeColor,
                              border: `1px solid ${row.badgeBorder}`,
                            }}
                          >
                            {row.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Overlapping Mobile Phone Mockup */}
              <div className="homev1-phone-frame mt-6 w-48 p-2 sm:absolute sm:-bottom-10 sm:right-0 sm:mt-0">
                <div className="rounded-[20px] bg-white px-3.5 py-4 text-center text-slate-900">
                  <p className="mb-2.5 text-[10px] font-semibold text-slate-500">
                    Pickup check, load L-1042
                  </p>
                  <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-slate-200 text-slate-600">
                    <UserCheck className="h-6 w-6" />
                  </div>
                  <div className="mb-2.5 flex items-center justify-center gap-1 text-[10px] font-semibold text-emerald-600">
                    <CheckCircle2 className="h-3 w-3" />
                    <span>Face match confirmed</span>
                  </div>
                  <div className="mb-1.5 flex justify-center gap-1.5">
                    {['4', '8', '2', '7'].map((digit, idx) => (
                      <span
                        key={idx}
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800"
                      >
                        {digit}
                      </span>
                    ))}
                  </div>
                  <p className="mb-3 text-[9px] text-slate-400">One-time pickup code</p>
                  <button
                    type="button"
                    className="w-full rounded-lg bg-slate-900 py-1.5 text-[11px] font-semibold text-white transition hover:bg-slate-800"
                  >
                    Confirm pickup
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Audience Strip */}
          <div
            id="solutions"
            className="homev1-glass-card mt-16 grid grid-cols-2 divide-y divide-slate-700/40 rounded-2xl sm:grid-cols-4 sm:divide-x sm:divide-y-0"
          >
            {AUDIENCE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center justify-center gap-3 px-4 py-4 text-xs font-medium text-white"
                >
                  <Icon className="h-4 w-4 shrink-0" style={{ color: COLORS.primaryAccent }} />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Integrations Bar */}
      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="homev1-glass-card flex flex-col items-center justify-between gap-6 rounded-2xl px-6 py-5 lg:flex-row">
          <div className="text-xs font-medium leading-snug lg:max-w-[160px]" style={{ color: COLORS.secondaryText }}>
            Connected with the systems you already use
          </div>
          <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {INTEGRATIONS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex flex-col items-center gap-2 text-center">
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-lg"
                    style={{
                      background: 'rgba(104, 200, 240, 0.08)',
                      border: '1px solid rgba(104, 200, 240, 0.2)',
                    }}
                  >
                    <Icon className="h-4 w-4" style={{ color: COLORS.primaryAccent }} />
                  </div>
                  <span className="text-[11px] font-medium" style={{ color: COLORS.secondaryText }}>
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section id="platform" className="mx-auto max-w-6xl px-6 py-16">
        <h2
          className="mb-10 text-center text-2xl font-bold sm:text-3xl"
          style={{ fontFamily: FONT_FAMILY.heading, color: COLORS.primaryText }}
        >
          Stop checking five systems to trust one load.
        </h2>

        <div className="relative grid items-stretch gap-6 md:grid-cols-2">
          {/* Today Card */}
          <div className="homev1-glass-card rounded-2xl p-7">
            <span
              className="mb-4 inline-block rounded-full px-3 py-1 text-[11px] font-medium"
              style={{
                background: 'rgba(148, 163, 184, 0.14)',
                color: COLORS.secondaryText,
              }}
            >
              Today
            </span>
            <h3 className="mb-5 text-lg font-bold text-white">Disconnected records</h3>
            <ul className="space-y-3.5">
              {DISCONNECTED_ITEMS.map((text) => (
                <li key={text} className="flex items-center gap-3 text-sm" style={{ color: COLORS.secondaryText }}>
                  <XCircle className="h-4 w-4 shrink-0 text-slate-500" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Center Arrow */}
          <div className="hidden md:flex md:items-center md:justify-center md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:z-10">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-full"
              style={{
                backgroundColor: '#131d35',
                border: `1px solid ${COLORS.cardBorder}`,
                boxShadow: `0 0 20px ${COLORS.cardGlow}`,
              }}
            >
              <ArrowRight className="h-4 w-4" style={{ color: COLORS.primaryAccent }} />
            </div>
          </div>

          {/* With AISAR Card */}
          <div className="homev1-glass-card-glow rounded-2xl p-7">
            <span
              className="mb-4 inline-block rounded-full px-3 py-1 text-[11px] font-semibold"
              style={{
                background: 'rgba(104, 200, 240, 0.18)',
                color: COLORS.primaryAccent,
              }}
            >
              With AISAR
            </span>
            <h3 className="mb-5 text-lg font-bold text-white">One connected, verified record</h3>
            <ul className="space-y-3.5">
              {CONNECTED_ITEMS.map((text) => (
                <li key={text} className="flex items-center gap-3 text-sm text-white">
                  <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: COLORS.primaryAccent }} />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Powerful Features Section */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10 text-center">
          <p
            className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em]"
            style={{ color: COLORS.primaryAccent }}
          >
            Powerful Features
          </p>
          <h2
            className="text-2xl font-bold sm:text-3xl"
            style={{ fontFamily: FONT_FAMILY.heading, color: COLORS.primaryText }}
          >
            Built for safety, designed for trust.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="homev1-feature-card flex flex-col gap-5 rounded-2xl p-5 sm:flex-row sm:items-center"
              >
                <div className="homev1-feature-thumb flex h-32 w-full shrink-0 items-center justify-center rounded-xl sm:w-40">
                  <Icon className="h-12 w-12" style={{ color: feat.accent }} />
                </div>
                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className="mb-2 text-base font-bold text-white">{feat.title}</h3>
                    <p className="mb-4 text-xs leading-relaxed" style={{ color: COLORS.secondaryText }}>
                      {feat.description}
                    </p>
                  </div>
                  <a
                    href="#cta"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold transition-opacity hover:opacity-80"
                    style={{ color: COLORS.primaryAccent }}
                  >
                    Learn more <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Roadmap Section */}
      <section id="roadmap" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-12 text-center">
          <p
            className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em]"
            style={{ color: COLORS.primaryAccent }}
          >
            Our Roadmap
          </p>
          <h2
            className="text-2xl font-bold sm:text-3xl"
            style={{ fontFamily: FONT_FAMILY.heading, color: COLORS.primaryText }}
          >
            Our 8-phase journey to a safer trucking ecosystem.
          </h2>
        </div>

        <div className="relative">
          <div className="homev1-roadmap-line absolute left-0 right-0 top-3.5 hidden h-0.5 lg:block" />
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-8">
            {ROADMAP_PHASES.map((phase) => (
              <div key={phase.step} className="relative flex flex-col items-center text-center">
                <div
                  className="relative z-10 mb-3 flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold"
                  style={{
                    backgroundColor: phase.step <= 4 ? COLORS.primaryAccent : '#1e293b',
                    color: phase.step <= 4 ? COLORS.buttonTextDark : COLORS.primaryText,
                    border: `2px solid ${COLORS.primaryAccent}`,
                    boxShadow: `0 0 14px ${COLORS.cardGlow}`,
                  }}
                >
                  {phase.step}
                </div>
                <div className="mb-1 text-[11px] font-bold text-white">{phase.quarter}</div>
                <div className="text-[11px] leading-snug" style={{ color: COLORS.secondaryText }}>
                  {phase.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p
              className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em]"
              style={{ color: COLORS.primaryAccent }}
            >
              FAQ
            </p>
            <h2
              className="mb-3 text-2xl font-bold sm:text-3xl"
              style={{ fontFamily: FONT_FAMILY.heading, color: COLORS.primaryText }}
            >
              Frequently asked questions
            </h2>
            <p className="mb-6 text-sm leading-relaxed" style={{ color: COLORS.secondaryText }}>
              Find answers to common questions about AISAR and how it works.
            </p>
            <CustomButton
              variant="outline"
              className="!w-auto !px-5 !py-2.5 !text-xs"
              iconRight={<ArrowRight className="h-3.5 w-3.5" />}
            >
              View all FAQs
            </CustomButton>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question} className="homev1-faq-item rounded-xl">
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-white"
                  >
                    <span>{item.question}</span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 shrink-0" style={{ color: COLORS.primaryAccent }} />
                    ) : (
                      <Plus className="h-4 w-4 shrink-0" style={{ color: COLORS.primaryAccent }} />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs leading-relaxed" style={{ color: COLORS.secondaryText }}>
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section id="cta" className="mx-auto max-w-6xl px-6 py-12">
        <div
          className="relative overflow-hidden rounded-2xl border border-slate-700/40 bg-cover bg-right"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="homev1-cta-banner px-8 py-12 sm:px-12">
            <h2
              className="mb-2 text-2xl font-bold sm:text-3xl"
              style={{ fontFamily: FONT_FAMILY.heading, color: COLORS.primaryText }}
            >
              See AISAR on your own fleet.
            </h2>
            <p className="mb-7 max-w-md text-sm" style={{ color: COLORS.secondaryText }}>
              Experience the power of verified, connected safety.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <CustomButton
                className="!w-auto !px-5 !py-2.5 !text-xs"
                iconRight={<ArrowRight className="h-3.5 w-3.5" />}
              >
                Request a demo
              </CustomButton>
              <CustomButton
                variant="outline"
                className="!w-auto !px-5 !py-2.5 !text-xs"
                icon={<PlayCircle className="h-3.5 w-3.5" style={{ color: COLORS.primaryAccent }} />}
              >
                Watch a walkthrough
              </CustomButton>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 pt-14 pb-8">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <AisarLogoMark />
              <p className="mt-3 text-xs" style={{ color: COLORS.secondaryText }}>
                Safer roads. Stronger fleets.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-7">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.heading}>
                  <h4 className="mb-3 text-xs font-semibold text-white">{col.heading}</h4>
                  <ul className="space-y-2">
                    {col.links.map((link) => (
                      <li key={link}>
                        <a
                          href="#top"
                          className="text-xs transition-colors hover:text-white"
                          style={{ color: COLORS.secondaryText }}
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-3 lg:col-span-2 lg:justify-end">
              <a
                href="#top"
                aria-label="LinkedIn"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/60 bg-slate-900/60 text-slate-400 transition hover:border-sky-400/50 hover:text-white"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="#top"
                aria-label="X"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/60 bg-slate-900/60 text-slate-400 transition hover:border-sky-400/50 hover:text-white"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#top"
                aria-label="YouTube"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/60 bg-slate-900/60 text-slate-400 transition hover:border-sky-400/50 hover:text-white"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          <div
            className="flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-[11px] sm:flex-row"
            style={{ color: COLORS.secondaryText }}
          >
            <span>© 2025 AISAR. All rights reserved.</span>
            <div className="flex items-center gap-4">
              <a href="#top" className="hover:text-white">
                Privacy Policy
              </a>
              <span>·</span>
              <a href="#top" className="hover:text-white">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
