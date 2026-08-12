import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { HeartPulse, Loader2, Stethoscope, UserRound } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { fetchDoctors } from '../lib/doctors'

type DoctorCardData = {
  id: number | string
  name: string
  specialty: string
  profession: string
  description: string
  status: string
  experience: string
  location: string
  focus: string
  avatar: string
}

function DoctorsPage() {
  const navigate = useNavigate()
  const [doctors, setDoctors] = useState<DoctorCardData[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<boolean>(false)
  const [source, setSource] = useState<'loading' | 'backend' | 'mock'>('loading')

  useEffect(() => {
    let mounted = true

    async function loadDoctors() {
      setLoading(true)
      setError(false)

      try {
        const result = await fetchDoctors()
        if (!mounted) return
        setDoctors(result.doctors as DoctorCardData[])
        setSource(result.source as 'backend' | 'mock')
      } catch (err) {
        if (!mounted) return
        setError(true)
        setDoctors([])
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }

    loadDoctors()

    return () => {
      mounted = false
    }
  }, [])

  return (
    <main className="min-h-screen bg-[var(--app-color-background)] px-4 py-6 text-[var(--app-color-foreground)] sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-full border border-[var(--app-color-border)] bg-[var(--app-color-surface)] px-5 py-3 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--app-color-primary)] text-white">
              <HeartPulse className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-semibold text-[var(--app-color-foreground)]">IRIKA</p>
              <p className="text-sm text-[var(--app-color-text-muted)]">Find your doctor</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => navigate('/')}>
              Back home
            </Button>
          </div>
        </header>

        <section className="rounded-[2rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface)] p-6 shadow-sm lg:p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">Doctors</p>
              <h1 className="text-3xl font-semibold text-[var(--app-color-foreground)]">Browse trusted specialists</h1>
              <p className="text-base leading-7 text-[var(--app-color-text-muted)]">
                Review available doctors, explore their professional focus, and continue into a richer profile experience.
              </p>
            </div>
            <div className="rounded-full border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] px-3 py-2 text-sm text-[var(--app-color-text-muted)]">
              {source === 'mock' ? 'Showing mock data' : 'Connected to API data'}
            </div>
          </div>

          {loading ? (
            <div className="mt-8 flex items-center justify-center rounded-[1.5rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] px-6 py-12">
              <div className="flex items-center gap-3 text-[var(--app-color-text-muted)]">
                <Loader2 className="h-5 w-5 animate-spin" />
                Loading doctors...
              </div>
            </div>
          ) : null}

          {!loading && error ? (
            <div className="mt-8 rounded-[1.5rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] p-6 text-sm text-[var(--app-color-text-muted)]">
              We could not reach the backend, so a fallback doctor list is being shown.
            </div>
          ) : null}

          {!loading && !error && doctors.length === 0 ? (
            <div className="mt-8 rounded-[1.5rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] p-6 text-sm text-[var(--app-color-text-muted)]">
              No doctors are available right now. Please check back soon.
            </div>
          ) : null}

          {!loading && doctors.length > 0 ? (
            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {doctors.map((doctor) => (
                <Card key={doctor.id} className="border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] shadow-sm">
                  <CardHeader className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-100 text-sm font-semibold text-sky-700">
                        {doctor.avatar}
                      </div>
                      <div className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                        {doctor.status}
                      </div>
                    </div>
                    <div>
                      <CardTitle className="text-lg text-[var(--app-color-foreground)]">{doctor.name}</CardTitle>
                      <CardDescription>{doctor.profession}</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="rounded-xl border border-[var(--app-color-border)] bg-[var(--app-color-surface)] p-3">
                      <p className="text-sm font-medium text-[var(--app-color-foreground)]">{doctor.specialty}</p>
                      <p className="mt-1 text-sm leading-6 text-[var(--app-color-text-muted)]">{doctor.description}</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[var(--app-color-text-muted)]">
                      <Stethoscope className="h-4 w-4 text-sky-600" />
                      {doctor.focus}
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-sm text-[var(--app-color-text-muted)]">
                        <UserRound className="h-4 w-4" />
                        {doctor.experience}
                      </div>
                      <Button size="sm" onClick={() => navigate(`/doctors/${doctor.id}/chat`)}>
                        Start chat
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : null}
        </section>
      </div>
    </main>
  )
}

export default DoctorsPage
