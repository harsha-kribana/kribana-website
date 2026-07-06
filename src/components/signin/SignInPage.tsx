import Link from "next/link";
import { routes } from "@/lib/routes";

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"
      />
      <path
        fill="#34A853"
        d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"
      />
      <path
        fill="#FBBC05"
        d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"
      />
      <path
        fill="#EA4335"
        d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"
      />
    </svg>
  );
}

export default function SignInPage() {
  return (
    <div className="flex h-dvh w-screen flex-col overflow-hidden bg-white">
      <header className="flex h-14 shrink-0 items-center px-6 md:px-10 lg:px-12">
        <Link href={routes.home} className="flex items-center gap-[10px] no-underline">
          <div className="flex h-[30px] w-[30px] items-center justify-center rounded-md bg-ink text-[17px] font-extrabold leading-none text-warning">
            K
          </div>
          <span className="text-lg font-bold tracking-[-0.3px] text-ink">kribana</span>
        </Link>
      </header>

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <aside className="hidden min-h-0 min-w-0 items-center justify-center lg:flex lg:w-1/2">
          <div className="flex h-full max-h-full w-full flex-col items-start justify-center bg-dark p-8">
            <h2 className="m-0 max-w-[400px] font-black uppercase leading-[1.08] tracking-[-0.03em] text-white">
              Your billing,
              <br />
              running while you&apos;re not.
            </h2>

            <div className="mt-8 flex w-[90%] flex-col gap-3">
              <div className="kb-float-card w-full">
                <div className="min-h-[124px] -rotate-[2deg] rounded-[10px] bg-[#FFFFFF] px-5 py-5 shadow-[0_12px_32px_rgba(0,0,0,0.2)]">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-semibold text-[#121212]">6:09 AM</span>
                      <span className="text-[13px] text-[#888888]">wallet.topped_up</span>
                    </div>
                    <p className="m-0 text-[16px] font-medium leading-[1.4] text-[#121212]">
                      Paid in 6 minutes. $4,200 added. Their pipeline never stopped.
                    </p>
                  </div>
                </div>
              </div>

              <div className="kb-float-card kb-float-card--2 w-full">
                <div className="mt-[10px] min-h-[124px] rotate-[2deg] rounded-[10px] bg-[#1A1A1A] px-5 py-5 shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-semibold text-[#E2F0B6]">9:30 AM — your inbox</span>
                      <span className="text-[13px] text-[#888888]">digest</span>
                    </div>
                    <p className="m-0 text-[16px] font-medium leading-[1.4] text-[#FFFFFF]">
                      &ldquo;While you were out: 3 top-ups, 1 recovery, 1 expansion flagged. Net +$7,120.&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <main
          id="main-content"
          className="flex min-h-0 min-w-0 flex-1 items-center justify-center overflow-hidden px-6 sm:px-10 lg:w-1/2 lg:px-14 xl:px-20"
        >
          <div className="w-full max-w-[400px]">
            <h2 className="m-0 text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-ink">
              Sign in
            </h2>
            <p className="mt-2 text-sm text-text-secondary">
              New to Kribana?{" "}
              <Link
                href={routes.startFree}
                className="font-medium text-ink underline-offset-2 hover:underline"
              >
                Start free <span aria-hidden="true">→</span>
              </Link>
            </p>

            <div className="mt-7 flex flex-col gap-5">
              <button type="button" className="kb-btn-secondary w-full gap-3 text-base">
                <GoogleIcon />
                Continue with Google
              </button>

              <div className="flex items-center gap-4">
                <div className="h-px flex-1 bg-border" />
                <span className="text-xs text-text-muted">or</span>
                <div className="h-px flex-1 bg-border" />
              </div>

              <form className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="work-email" className="text-sm font-semibold text-ink">
                    Work email
                  </label>
                  <input
                    id="work-email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="jordan@company.com"
                    className="kb-form-input"
                  />
                </div>

                <button type="button" className="kb-btn-primary w-full">
                  Send code <span aria-hidden="true">→</span>
                </button>

                <p className="m-0 text-center text-xs leading-relaxed text-text-secondary">
                  No password to remember — we&apos;ll email you a one-time 6-digit code.
                </p>
              </form>

              <p className="m-0 text-center text-xs leading-relaxed text-text-secondary">
                By continuing you agree to our{" "}
                <Link href={routes.demo} className="underline-offset-2 hover:underline">
                  Terms
                </Link>{" "}
                and{" "}
                <Link href={routes.demo} className="underline-offset-2 hover:underline">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </main>
      </div>

      <footer className="flex h-12 shrink-0 items-center justify-between gap-4 border-t border-border px-6 md:px-10 lg:px-12">
        <span className="text-xs text-text-secondary">© 2026 Kribana, Inc.</span>
        <nav className="flex items-center gap-5 text-xs">
          <Link href={routes.demo} className="text-text-secondary no-underline hover:text-ink">
            Terms
          </Link>
          <Link href={routes.demo} className="text-text-secondary no-underline hover:text-ink">
            Privacy
          </Link>
          <Link href={routes.mailto} className="text-text-secondary no-underline hover:text-ink">
            Help
          </Link>
        </nav>
      </footer>
    </div>
  );
}
