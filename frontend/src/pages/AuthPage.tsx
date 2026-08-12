import { useNavigate } from 'react-router-dom'
import { SignIn, SignUp } from '@clerk/react'
import { BrainCircuit, CheckCircle2, HeartPulse, ShieldCheck, Sparkles } from 'lucide-react'
import { Button } from '../components/ui/button'

type AuthPageProps = {
  type: 'sign-in' | 'sign-up'
}

function AuthPage({ type }: AuthPageProps) {
  const navigate = useNavigate()

  return (
    <main className="min-h-screen bg-[var(--app-color-background)] px-4 py-6 text-[var(--app-color-foreground)] sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-6xl flex-col overflow-hidden rounded-[2rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface)] shadow-sm lg:flex-row">
        <section className="flex flex-1 flex-col justify-between bg-[linear-gradient(135deg,var(--app-color-surface-muted)_0%,#edf7ff_100%)] p-6 sm:p-8 lg:p-10">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--app-color-primary)] text-white shadow-sm">
                <HeartPulse className="h-5 w-5" />
              </div>
              <div>
                <p className="text-lg font-semibold text-[var(--app-color-foreground)]">IRIKA</p>
                <p className="text-sm text-[var(--app-color-text-muted)]">Private care guidance</p>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <h1 className="text-3xl font-semibold tracking-tight text-[var(--app-color-foreground)] sm:text-4xl">
                {type === 'sign-in' ? 'Welcome back to IRIKA' : 'Join IRIKA'}
              </h1>
              <p className="max-w-lg text-base leading-7 text-[var(--app-color-text-muted)]">
                {type === 'sign-in'
                  ? 'Continue your care journey with a calm, secure sign-in experience.'
                  : 'Create your account to access secure doctor guidance and specialist support.'}
              </p>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-[1.75rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface)] p-4 shadow-sm">
            <div className="rounded-[1.35rem] bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.18),_transparent_55%),linear-gradient(135deg,#f8fcff_0%,#eef7ff_100%)] p-4 sm:p-5">
              <div className="flex items-center justify-between rounded-2xl border border-sky-100 bg-white/80 px-3 py-3 shadow-sm backdrop-blur">
                <div>
                  <p className="text-sm font-semibold text-[var(--app-color-foreground)]">Secure care dashboard</p>
                  <p className="text-xs text-[var(--app-color-text-muted)]">A calm and polished onboarding experience</p>
                </div>
                <div className="rounded-full bg-sky-100 p-2 text-sky-700">
                  <BrainCircuit className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-[1.05fr_0.95fr]">
                <div className="rounded-[1.25rem] border border-sky-100 bg-white p-4 shadow-sm">
                  <svg viewBox="0 0 320 220" className="h-full w-full" aria-label="Care illustration">
                    <rect x="34" y="34" width="252" height="152" rx="28" fill="#f8fbff" />
                    <circle cx="112" cy="102" r="50" fill="#dbeafe" />
                    <path d="M112 64c-14 0-24 10-24 24 0 9 5 16 12 20v10h24v-10c7-4 12-11 12-20 0-14-10-24-24-24Z" fill="#0f172a" />
                    <path d="M91 123c8-12 24-20 41-20s33 8 41 20l12 20H79l12-20Z" fill="#38bdf8" />
                    <rect x="176" y="84" width="66" height="26" rx="13" fill="#0f172a" />
                    <rect x="176" y="118" width="84" height="16" rx="8" fill="#94a3b8" />
                    <rect x="176" y="142" width="72" height="16" rx="8" fill="#cbd5e1" />
                    <path d="M233 58c12 0 22 10 22 22 0 8-4 15-10 19l-12-19-12 19c-6-4-10-11-10-19 0-12 10-22 22-22Z" fill="#22c55e" />
                  </svg>
                </div>

                <div className="space-y-2">
                  <div className="rounded-2xl border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] p-3">
                    <div className="flex items-center gap-2 text-sm font-medium text-[var(--app-color-foreground)]">
                      <ShieldCheck className="h-4 w-4 text-emerald-600" />
                      Secure account access
                    </div>
                    <p className="mt-1 text-sm text-[var(--app-color-text-muted)]">Protected sign-in with a calm, dependable experience.</p>
                  </div>
                  <div className="rounded-2xl border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] p-3">
                    <div className="flex items-center gap-2 text-sm font-medium text-[var(--app-color-foreground)]">
                      <Sparkles className="h-4 w-4 text-sky-600" />
                      Personalized care support
                    </div>
                    <p className="mt-1 text-sm text-[var(--app-color-text-muted)]">Tailored guidance that feels clear and human from day one.</p>
                  </div>
                  <div className="rounded-2xl border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] p-3">
                    <div className="flex items-center gap-2 text-sm font-medium text-[var(--app-color-foreground)]">
                      <CheckCircle2 className="h-4 w-4 text-violet-600" />
                      A light, professional experience
                    </div>
                    <p className="mt-1 text-sm text-[var(--app-color-text-muted)]">Everything is designed to feel welcoming, simple, and reassuring.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-1 items-center justify-center p-6 sm:p-8 lg:p-10 lg:min-h-[560px]">
          <div className="mx-auto flex w-full max-w-md flex-col items-center justify-center rounded-[1.5rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface)] p-4 shadow-sm lg:min-h-[480px]">
            <div className="mb-5 flex w-full items-center justify-between gap-3 rounded-full border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] px-3 py-2 shadow-sm">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-100 text-sky-700">
                  <HeartPulse className="h-4 w-4" />
                </div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">
                  {type === 'sign-in' ? 'Sign in' : 'Sign up'}
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 rounded-full px-3 text-sm font-medium hover:bg-white"
                onClick={() => navigate('/')}
              >
                Back home
              </Button>
            </div>
            <div className="flex w-full justify-center">
              {type === 'sign-in' ? (
                <SignIn
                  routing="path"
                  path="/sign-in"
                  signUpUrl="/sign-up"
                  forceRedirectUrl="/profile"
                  fallbackRedirectUrl="/profile"
                />
              ) : (
                <SignUp
                  routing="path"
                  path="/sign-up"
                  signInUrl="/sign-in"
                  forceRedirectUrl="/profile"
                  fallbackRedirectUrl="/profile"
                />
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default AuthPage
