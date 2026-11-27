import React, { useState } from 'react';
import background2Img from '../../../assets/background2.png';
import { COLORS, FONT_FAMILY, FONT_SIZE } from '../../../Const/Display';
import { CustomButton } from '../../../CustomComp/CustomButton';
import { CustomInput } from '../../../CustomComp/CustomInput';

const MailIcon = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const ArrowLeftIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m12 19-7-7 7-7" />
    <path d="M19 12H5" />
  </svg>
);

const ShieldIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ color: COLORS.primaryAccent }}
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const MarkEmailReadIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    <path d="m16 19 2 2 4-4" />
  </svg>
);

export default function ForgetPasswordV2() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [resent, setResent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValid) {
      setError('Enter a valid company email address');
      return;
    }

    setError('');
    setEmail(trimmed);
    setSubmitted(true);
  };

  const handleResend = () => {
    setResent(true);
    setTimeout(() => setResent(false), 2500);
  };

  return (
    <main
      className="flex min-h-screen w-full flex-col lg:flex-row"
      style={{
        backgroundColor: COLORS.primaryBg,
        fontFamily: FONT_FAMILY.sans,
        color: COLORS.primaryText,
      }}
    >
      {/* Left Panel: Truck Highway Image */}
      <section
        className="relative hidden min-h-[320px] bg-cover bg-center bg-no-repeat lg:flex lg:w-[48%] lg:flex-none"
        style={{ backgroundImage: `url(${background2Img})` }}
        aria-label="AISAR Fleet"
      />

      {/* Right Panel: Clean Auth Form */}
      <section
        className="relative flex w-full flex-1 flex-col justify-between overflow-hidden px-6 py-8 sm:px-12 sm:py-10 lg:w-[52%] lg:border-l lg:px-16 xl:px-20"
        style={{ borderColor: COLORS.inputBorder }}
      >
        {/* Subtle radial ambient glow */}
        <div
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full blur-3xl"
          style={{ background: 'rgba(104, 200, 240, 0.06)' }}
          aria-hidden="true"
        />

        {/* Top Brand Header */}
        <header className="relative z-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
              style={{
                backgroundColor: COLORS.primaryAccent,
                color: COLORS.primaryBg,
              }}
              aria-hidden="true"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M8.5 4L4 20H10.5L11.2 16H12.8L13.5 20H20L15.5 4H8.5ZM11.4 13L11.8 9.5H12.2L12.6 13H11.4ZM11.9 7L12 5.5L12.1 7H11.9Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <div className="flex flex-col leading-tight">
              <span
                className="font-bold tracking-widest uppercase"
                style={{
                  color: COLORS.primaryText,
                  fontSize: FONT_SIZE.base,
                }}
              >
                AISAR
              </span>
              <span
                className="font-medium tracking-wider uppercase"
                style={{
                  color: COLORS.primaryAccent,
                  fontSize: '0.6875rem',
                }}
              >
                FLEET PORTAL
              </span>
            </div>
          </div>

        </header>

        {/* Center Form / Confirmation Container */}
        <div className="my-auto w-full max-w-[520px] self-center py-10">
          {!submitted ? (
            <div>
              <h1
                className="font-bold tracking-tight"
                style={{
                  color: COLORS.primaryText,
                  fontFamily: FONT_FAMILY.heading,
                  fontSize: FONT_SIZE['3xl'],
                }}
              >
                Forgot your password?
              </h1>
              <p
                className="mt-2.5 leading-relaxed"
                style={{
                  color: COLORS.secondaryText,
                  fontSize: FONT_SIZE.sm,
                }}
              >
                Enter the email address associated with your AISAR account and
                we&apos;ll send you a secure reset link.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                <div>
                  <CustomInput
                    id="forget-v2-email"
                    type="email"
                    label="Email address"
                    leadingIcon={<MailIcon size={17} />}
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    required
                    autoComplete="email"
                  />
                  <p
                    className="mt-2"
                    style={{
                      color: COLORS.secondaryText,
                      fontSize: FONT_SIZE.xs,
                    }}
                  >
                    We&apos;ll send a one-time reset link valid for 15 minutes
                  </p>
                  {error && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-400"
                    >
                      {error}
                    </p>
                  )}
                </div>

                <CustomButton
                  type="submit"
                  variant="primary"
                  className="!rounded-xl"
                  iconRight={<ArrowRightIcon />}
                >
                  Send Reset Link
                </CustomButton>
              </form>

              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() => window.history.back()}
                  className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium transition-opacity hover:opacity-80"
                  style={{ color: COLORS.secondaryText }}
                >
                  <ArrowLeftIcon />
                  <span>Back to Login</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: COLORS.surface,
                  border: `1px solid ${COLORS.inputBorder}`,
                  color: COLORS.primaryAccent,
                }}
              >
                <MarkEmailReadIcon />
              </div>

              <div>
                <h1
                  className="font-bold tracking-tight"
                  style={{
                    color: COLORS.primaryText,
                    fontFamily: FONT_FAMILY.heading,
                    fontSize: FONT_SIZE['3xl'],
                  }}
                >
                  Check your inbox
                </h1>
                <p
                  className="mt-2.5 leading-relaxed"
                  style={{
                    color: COLORS.secondaryText,
                    fontSize: FONT_SIZE.sm,
                  }}
                >
                  We sent a password reset link to{' '}
                  <span
                    className="font-semibold"
                    style={{ color: COLORS.primaryText }}
                  >
                    {email}
                  </span>
                  . The link expires in 15 minutes.
                </p>
              </div>

              <div className="space-y-4">
                <CustomButton
                  type="button"
                  variant="outline"
                  className="!rounded-xl"
                  onClick={handleResend}
                >
                  {resent ? 'Link Resent' : 'Resend Reset Link'}
                </CustomButton>

                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setError('');
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium transition-opacity hover:opacity-80"
                    style={{ color: COLORS.secondaryText }}
                  >
                    <ArrowLeftIcon />
                    <span>Back to Login</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Footer */}
        <footer
          className="flex flex-wrap items-center justify-between gap-3 border-t pt-5"
          style={{
            borderColor: COLORS.inputBorder,
            color: COLORS.secondaryText,
            fontSize: FONT_SIZE.xs,
          }}
        >
          <div className="flex items-center gap-1.5">
            <ShieldIcon />
            <span className="tracking-wide uppercase">256-BIT ENCRYPTED</span>
          </div>
          <a
            href="#support"
            className="transition-colors hover:underline"
            style={{ color: COLORS.secondaryText }}
          >
            Need help? Contact Fleet Support
          </a>
        </footer>
      </section>
    </main>
  );
}
