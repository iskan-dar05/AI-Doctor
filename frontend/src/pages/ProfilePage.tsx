import { useNavigate } from 'react-router-dom'
import { useUser, UserButton } from '@clerk/react'
import { HeartPulse } from 'lucide-react'
import { Button } from '../components/ui/button'

function ProfilePage() {
  const navigate = useNavigate()
  const { user } = useUser()

  return (
    <main className="min-h-screen bg-[var(--app-color-background)] px-4 py-6 text-[var(--app-color-foreground)] sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-full border border-[var(--app-color-border)] bg-[var(--app-color-surface)] px-5 py-3 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--app-color-primary)] text-white">
              <HeartPulse className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-semibold text-[var(--app-color-foreground)]">IRIKA</p>
              <p className="text-sm text-[var(--app-color-text-muted)]">Your profile</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => navigate('/')}>
              Back home
            </Button>
            <UserButton />
          </div>
        </header>

        <section className="rounded-[2rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface)] p-6 shadow-sm lg:p-8">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">Profile</p>
            <h1 className="text-3xl font-semibold text-[var(--app-color-foreground)]">
              Welcome back, {user?.firstName || user?.emailAddresses?.[0]?.emailAddress || 'there'}.
            </h1>
            <p className="max-w-2xl text-base leading-7 text-[var(--app-color-text-muted)]">
              Your account is active and your Clerk profile controls remain intact. You can continue using IRIKA from here or return to the main experience.
            </p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-[1.5rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] p-4">
              <p className="text-sm font-semibold text-[var(--app-color-foreground)]">Signed-in access</p>
              <p className="mt-1 text-sm text-[var(--app-color-text-muted)]">You can manage your account through Clerk&apos;s default profile menu.</p>
            </div>
            <div className="rounded-[1.5rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] p-4">
              <p className="text-sm font-semibold text-[var(--app-color-foreground)]">Next step</p>
              <p className="mt-1 text-sm text-[var(--app-color-text-muted)]">Head back to the landing page to continue your care plan.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default ProfilePage
