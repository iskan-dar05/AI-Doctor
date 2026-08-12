import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Clock3,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
} from 'lucide-react'
import { useAuth } from '@clerk/react'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { ScrollArea } from '../components/ui/scroll-area'

const specialists = [
  {
    name: 'Dr. Maya Chen',
    specialty: 'Cardiology',
    description: 'AI-guided heart health insights with compassionate specialist care.',
    rating: '4.9',
    status: 'Available now',
    accent: 'from-sky-500 to-cyan-400',
  },
  {
    name: 'Dr. Aiden Brooks',
    specialty: 'General Medicine',
    description: 'Trusted care for everyday symptoms, follow-ups, and wellness plans.',
    rating: '4.8',
    status: 'Online today',
    accent: 'from-emerald-500 to-lime-400',
  },
  {
    name: 'Dr. Sofia Patel',
    specialty: 'Neurology',
    description: 'Personalized support for brain, nerve, and recovery-focused journeys.',
    rating: '5.0',
    status: 'New booking',
    accent: 'from-violet-500 to-fuchsia-400',
  },
  {
    name: 'Dr. Noah Rivera',
    specialty: 'Pediatrics',
    description: 'Gentle, modern guidance for families and young patients.',
    rating: '4.7',
    status: 'Weekend slots',
    accent: 'from-amber-500 to-orange-400',
  },
]

function LandingPage() {
  const navigate = useNavigate()
  const { isLoaded, isSignedIn } = useAuth()

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,var(--app-color-surface-muted)_0%,#f3f9ff_45%,var(--app-color-background)_100%)] px-4 py-6 text-[var(--app-color-foreground)] sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-full border border-[var(--app-color-border)] bg-[var(--app-color-surface)]/85 px-5 py-3 shadow-sm backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--app-color-primary)] text-white shadow-sm">
              <HeartPulse className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-semibold text-[var(--app-color-foreground)]">IRIKA</p>
              <p className="text-sm text-[var(--app-color-text-muted)]">Doctor AI experience</p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-2 text-sm text-[var(--app-color-text-muted)]">
            <a className="rounded-full px-3 py-2 transition hover:bg-[var(--app-color-surface-muted)] hover:text-[var(--app-color-foreground)]" href="#doctors">
              Doctors
            </a>
            <a className="rounded-full px-3 py-2 transition hover:bg-[var(--app-color-surface-muted)] hover:text-[var(--app-color-foreground)]" href="#about">
              About
            </a>
            <a className="rounded-full px-3 py-2 transition hover:bg-[var(--app-color-surface-muted)] hover:text-[var(--app-color-foreground)]" href="#contact">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            {isLoaded && (isSignedIn ? (
              <>
                <Button variant="outline" onClick={() => navigate('/profile')}>
                  Profile
                </Button>
                <Button variant="ghost" onClick={() => navigate('/profile')}>
                  Open app
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" onClick={() => navigate('/sign-in')}>
                  Sign in
                </Button>
                <Button onClick={() => navigate('/sign-up')}>Sign up</Button>
              </>
            ))}
          </div>
        </header>

        <section className="grid gap-6 rounded-[2rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface)] p-6 shadow-[0_20px_80px_-34px_rgba(15,23,42,0.3)] lg:grid-cols-[1.05fr_0.95fr] lg:p-10">
          <div className="flex flex-col justify-center space-y-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-sm font-medium text-sky-700">
              <Sparkles className="h-4 w-4" />
              AI-powered medical guidance, reimagined
            </div>

            <div className="space-y-4">
              <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-[var(--app-color-foreground)] sm:text-5xl">
                Meet your new AI healthcare companion.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-[var(--app-color-text-muted)]">
                IRIKA helps you discover trusted specialists, explore doctor profiles, and begin a supportive consultation experience with a modern, human-centered interface.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button size="lg" className="gap-2" onClick={() => navigate(isSignedIn ? '/profile' : '/sign-up')}>
                Get started
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" onClick={() => navigate('/doctors')}>
                Explore doctors
              </Button>
            </div>

            <div className="flex flex-wrap gap-3 text-sm text-[var(--app-color-text-muted)]">
              <div className="flex items-center gap-2 rounded-full border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] px-3 py-2">
                <Clock3 className="h-4 w-4 text-sky-600" />
                24/7 availability
              </div>
              <div className="flex items-center gap-2 rounded-full border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] px-3 py-2">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                Verified specialists
              </div>
              <div className="flex items-center gap-2 rounded-full border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] px-3 py-2">
                <CheckCircle2 className="h-4 w-4 text-violet-600" />
                Secure experience
              </div>
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] p-4 shadow-inner">
            <div className="rounded-[1.25rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface)] p-4">
              <div className="mb-4 flex items-center justify-between rounded-2xl border border-sky-100 bg-[linear-gradient(135deg,#f8fbff_0%,#eef7ff_100%)] px-4 py-3 text-[var(--app-color-foreground)] shadow-sm">
                <div>
                  <p className="text-sm font-semibold">AI Care Assistant</p>
                  <p className="text-xs text-[var(--app-color-text-muted)]">Your guided wellness companion</p>
                </div>
                <div className="rounded-full bg-white/80 p-2 text-sky-700 shadow-sm">
                  <BrainCircuit className="h-5 w-5" />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-[1fr_0.9fr]">
                <div className="rounded-2xl bg-gradient-to-br from-sky-500 via-cyan-400 to-emerald-400 p-4 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold">Today&apos;s care plan</p>
                      <p className="mt-1 text-xs text-white/80">Personalized support ready</p>
                    </div>
                    <div className="rounded-full bg-white/20 p-2">
                      <Stethoscope className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="mt-6 flex items-end justify-between">
                    <div>
                      <p className="text-3xl font-semibold">24/7</p>
                      <p className="text-xs text-white/80">doctor guidance</p>
                    </div>
                    <div className="rounded-full border border-white/40 bg-white/10 px-3 py-1 text-xs font-medium">
                      Live support
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="rounded-2xl border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] p-3">
                    <div className="flex items-center gap-2 text-sm font-medium text-[var(--app-color-foreground)]">
                      <ShieldCheck className="h-4 w-4 text-emerald-600" />
                      Trusted specialists
                    </div>
                    <p className="mt-1 text-sm text-[var(--app-color-text-muted)]">Verified profiles for fast, confident care decisions.</p>
                  </div>
                  <div className="rounded-2xl border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] p-3">
                    <div className="flex items-center gap-2 text-sm font-medium text-[var(--app-color-foreground)]">
                      <Sparkles className="h-4 w-4 text-sky-600" />
                      Smart recommendations
                    </div>
                    <p className="mt-1 text-sm text-[var(--app-color-text-muted)]">AI matches you with the right doctor based on your needs.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="doctors" className="rounded-[2rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface)] p-6 shadow-sm lg:p-8">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">Top AI doctors</p>
              <h2 className="text-2xl font-semibold text-[var(--app-color-foreground)]">Meet your next specialist</h2>
            </div>
            <Button variant="outline">View all doctors</Button>
          </div>

          <ScrollArea className="w-full">
            <div className="flex gap-4 pb-3">
              {specialists.map((doctor) => (
                <Card key={doctor.name} className="min-w-[260px] flex-1 border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] shadow-sm">
                  <div className={`h-2 rounded-t-2xl bg-gradient-to-r ${doctor.accent}`} />
                  <CardHeader>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <CardTitle className="text-lg">{doctor.name}</CardTitle>
                        <CardDescription>{doctor.specialty}</CardDescription>
                      </div>
                      <div className="flex items-center gap-1 rounded-full bg-[var(--app-color-surface)] px-2 py-1 text-sm font-medium text-[var(--app-color-foreground)] shadow-sm">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        {doctor.rating}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm leading-6 text-[var(--app-color-text-muted)]">{doctor.description}</p>
                    <div className="flex items-center justify-between text-sm text-[var(--app-color-text-muted)]">
                      <span className="rounded-full bg-[var(--app-color-surface)] px-2.5 py-1 shadow-sm">{doctor.status}</span>
                      <Button size="sm" onClick={() => navigate(isSignedIn ? '/profile' : '/sign-in')}>
                        Book consult
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </section>

        <section id="about" className="grid gap-4 rounded-[2rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface)] p-6 shadow-sm lg:grid-cols-[1.1fr_0.9fr] lg:p-8">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">Why IRIKA</p>
            <h2 className="text-2xl font-semibold text-[var(--app-color-foreground)]">A premium experience for modern medical discovery</h2>
            <p className="text-base leading-7 text-[var(--app-color-text-muted)]">
              From onboarding to specialist discovery, every interaction is designed to feel clear, calm, and helpful for users who want trustworthy AI-guided support.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] p-4">
              <p className="text-sm font-semibold text-[var(--app-color-foreground)]">Trusted by patients</p>
              <p className="mt-1 text-sm text-[var(--app-color-text-muted)]">Designed for simple, reassuring care journeys.</p>
            </div>
            <div className="rounded-2xl border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] p-4">
              <p className="text-sm font-semibold text-[var(--app-color-foreground)]">Fast specialist matching</p>
              <p className="mt-1 text-sm text-[var(--app-color-text-muted)]">Find the right doctors without friction.</p>
            </div>
            <div className="rounded-2xl border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] p-4">
              <p className="text-sm font-semibold text-[var(--app-color-foreground)]">Secure interactions</p>
              <p className="mt-1 text-sm text-[var(--app-color-text-muted)]">Private and polished experiences from introduction to consultation.</p>
            </div>
            <div className="rounded-2xl border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] p-4">
              <p className="text-sm font-semibold text-[var(--app-color-foreground)]">Smart AI support</p>
              <p className="mt-1 text-sm text-[var(--app-color-text-muted)]">Helpful assistance that guides users with confidence.</p>
            </div>
          </div>
        </section>

        <footer id="contact" className="flex flex-col gap-3 rounded-[2rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface)] px-6 py-5 text-sm text-[var(--app-color-text-muted)] shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 IRIKA. Trusted doctor AI experiences for modern care.</p>
          <div className="flex gap-4">
            <a className="transition hover:text-[var(--app-color-foreground)]" href="#doctors">
              Doctors
            </a>
            <a className="transition hover:text-[var(--app-color-foreground)]" href="#about">
              About
            </a>
            <a className="transition hover:text-[var(--app-color-foreground)]" href="#contact">
              Contact
            </a>
          </div>
        </footer>
      </div>
    </main>
  )
}

export default LandingPage
