import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, HeartPulse, Loader2, MapPin, Star, Stethoscope, UserRound } from 'lucide-react'
import { Button } from '../components/ui/button'
import { fetchDoctorById } from '../lib/doctors'

type DoctorDetailData = {
  id: number | string
  name: string
  specialty: string
  profession: string
  description: string
  status: string
  rating: string
  reviewCount: string
  experience: string
  location: string
  focus: string
  avatar: string
}

function DoctorDetailPage() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const [doctor, setDoctor] = useState<DoctorDetailData | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [source, setSource] = useState<'loading' | 'backend' | 'mock'>('loading')

  useEffect(() => {
    let mounted = true

    async function loadDoctor() {
      setLoading(true)
      try {
        const result = await fetchDoctorById(id ?? '')
        if (!mounted) return
        setDoctor(result.doctor as DoctorDetailData | null)
        setSource(result.source as 'backend' | 'mock')
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }

    loadDoctor()

    return () => {
      mounted = false
    }
  }, [id])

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
              <p className="text-sm text-[var(--app-color-text-muted)]">Doctor profile</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => navigate('/doctors')}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to doctors
            </Button>
          </div>
        </header>

        {loading ? (
          <div className="flex items-center justify-center rounded-[2rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface)] px-6 py-16 text-[var(--app-color-text-muted)]">
            <div className="flex items-center gap-3">
              <Loader2 className="h-5 w-5 animate-spin" />
              Loading doctor profile...
            </div>
          </div>
        ) : null}

        {!loading && !doctor ? (
          <div className="rounded-[2rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface)] p-8 text-[var(--app-color-text-muted)]">
            This doctor profile could not be found.
          </div>
        ) : null}

        {!loading && doctor ? (
          <section className="rounded-[2rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface)] p-6 shadow-sm lg:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="space-y-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sky-100 text-xl font-semibold text-sky-700">
                  {doctor.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">Professional profile</p>
                  <h1 className="mt-2 text-3xl font-semibold text-[var(--app-color-foreground)]">{doctor.name}</h1>
                  <p className="mt-2 text-lg text-[var(--app-color-text-muted)]">{doctor.profession}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <div className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">
                    {doctor.status}
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] px-3 py-2 text-sm font-medium text-[var(--app-color-foreground)]">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    {doctor.rating} · {doctor.reviewCount}
                  </div>
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] p-4 lg:min-w-[280px]">
                <div className="flex items-center gap-2 text-sm font-medium text-[var(--app-color-foreground)]">
                  <Stethoscope className="h-4 w-4 text-sky-600" />
                  Specialty
                </div>
                <p className="mt-2 text-sm text-[var(--app-color-text-muted)]">{doctor.specialty}</p>
                <div className="mt-4 flex items-center gap-2 text-sm font-medium text-[var(--app-color-foreground)]">
                  <MapPin className="h-4 w-4 text-sky-600" />
                  Location
                </div>
                <p className="mt-2 text-sm text-[var(--app-color-text-muted)]">{doctor.location}</p>
                <div className="mt-4 flex items-center gap-2 text-sm font-medium text-[var(--app-color-foreground)]">
                  <UserRound className="h-4 w-4 text-sky-600" />
                  Experience
                </div>
                <p className="mt-2 text-sm text-[var(--app-color-text-muted)]">{doctor.experience}</p>
                <div className="mt-6 flex flex-col gap-2">
                  <Button onClick={() => navigate(`/doctors/${doctor.id}/chat`)}>Start chat</Button>
                  <Button variant="outline" onClick={() => navigate('/')}>Back home</Button>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-[1.5rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] p-5">
                <h2 className="text-xl font-semibold text-[var(--app-color-foreground)]">About</h2>
                <p className="mt-3 text-base leading-7 text-[var(--app-color-text-muted)]">{doctor.description}</p>
              </div>

              <div className="rounded-[1.5rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] p-5">
                <h2 className="text-xl font-semibold text-[var(--app-color-foreground)]">Care focus</h2>
                <p className="mt-3 text-base leading-7 text-[var(--app-color-text-muted)]">{doctor.focus}</p>
                <div className="mt-6 rounded-2xl border border-[var(--app-color-border)] bg-[var(--app-color-surface)] p-4 text-sm text-[var(--app-color-text-muted)]">
                  Data source: {source === 'mock' ? 'mock fallback' : 'backend response'}
                </div>
              </div>
            </div>
          </section>
        ) : null}
      </div>
    </main>
  )
}

export default DoctorDetailPage
