import React, { useState } from 'react';
import backgroundImg from '../../../assets/background.png';
import { COLORS } from '../../../Const/Display';
import { AuthCard } from '../../../CustomComp/AuthCard';
import { BrandLogo } from '../../../CustomComp/BrandLogo';
import { CustomButton } from '../../../CustomComp/CustomButton';
import { CustomInput } from '../../../CustomComp/CustomInput';
import { forgetStyles } from './Style';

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

const SendIcon = () => (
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
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </svg>
);

const ChevronLeftIcon = () => (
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
    <path d="m15 18-6-6 6-6" />
  </svg>
);

const ShieldCheckIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="currentColor"
    style={{ color: COLORS.primaryAccent }}
  >
    <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm-1.06 13.54L7.4 12l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41-5.64 5.66z" />
  </svg>
);

export default function ForgetPassword() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <main
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat px-4 py-8 lg:justify-between lg:px-16 xl:px-24"
      style={{
        ...forgetStyles.pageWrapper,
        backgroundImage: `url(${backgroundImg})`,
      }}
    >
      {/* Subtle dark gradient overlay for legibility */}
      <div
        className="pointer-events-none absolute inset-0"
        style={forgetStyles.overlay}
        aria-hidden="true"
      />

      {/* Left: Glassmorphic Forgot Password Card */}
      <div className="relative z-10 flex w-full justify-center lg:w-auto lg:justify-start lg:pl-12 xl:pl-20">
        <AuthCard>
          <div className="flex flex-col items-center text-center">
            <BrandLogo size={54} />

            <h1
              className="mt-6 font-bold tracking-tight"
              style={forgetStyles.heading}
            >
              Forgot{' '}
              <span style={forgetStyles.headingAccent}>Password?</span>
            </h1>

            <p
              className="mt-2.5 max-w-[300px] leading-relaxed"
              style={forgetStyles.subtitle}
            >
              No worries! Enter your email address and we&apos;ll send you a
              secure link to reset your password.
            </p>

            {/* Glowing dot divider */}
            <div className="my-6 flex w-full items-center justify-center">
              <div
                className="h-px w-20"
                style={forgetStyles.dividerLine}
              />
              <span
                className="mx-2 h-2 w-2 rounded-full"
                style={forgetStyles.dividerDot}
              />
              <div
                className="h-px w-20"
                style={forgetStyles.dividerLine}
              />
            </div>

            <form onSubmit={handleSubmit} className="w-full space-y-5">
              <CustomInput
                id="forget-email"
                type="email"
                label="Email Address"
                labelIcon={<MailIcon size={14} />}
                leadingIcon={<MailIcon size={17} />}
                placeholder="name@company.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                required
                autoComplete="email"
              />

              {submitted && (
                <p
                  role="status"
                  className="rounded-lg px-3 py-2 text-xs font-medium"
                  style={{
                    backgroundColor: 'rgba(104, 200, 240, 0.14)',
                    color: COLORS.primaryAccent,
                    border: `1px solid ${COLORS.cardBorder}`,
                  }}
                >
                  Reset link sent to {email}. Please check your inbox.
                </p>
              )}

              <CustomButton type="submit" variant="primary" icon={<SendIcon />}>
                Send Reset Link
              </CustomButton>
            </form>

            {/* OR separator */}
            <div className="my-4 flex w-full items-center justify-center">
              <span
                className="font-medium tracking-widest uppercase"
                style={forgetStyles.orText}
              >
                OR
              </span>
            </div>

            <CustomButton
              type="button"
              variant="outline"
              icon={<ChevronLeftIcon />}
              onClick={() => window.history.back()}
            >
              Back to Login
            </CustomButton>

            {/* Security footer */}
            <div
              className="mt-6 flex items-center justify-center gap-2"
              style={forgetStyles.footerText}
            >
              <ShieldCheckIcon />
              <span>Your information is safe with us</span>
            </div>
          </div>
        </AuthCard>
      </div>

      {/* Right: Hero Copy positioned after the lock/shield */}
      <div className="relative z-10 hidden text-left lg:absolute lg:top-20 lg:right-8 lg:block xl:top-24 xl:right-12">
        <h2
          className="text-3xl font-semibold leading-snug tracking-tight xl:text-4xl"
          style={forgetStyles.heroTitle}
        >
          Reset Your Access
          <br />
          <span style={forgetStyles.heroAccent}>Get Back</span> on the Road
        </h2>
        <div
          className="mt-4 h-[2px] w-24 rounded-full"
          style={forgetStyles.heroUnderline}
        />
      </div>
    </main>
  );
}
