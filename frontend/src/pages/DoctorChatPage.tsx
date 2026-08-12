import { FormEvent, KeyboardEvent, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ClipboardList,
  HeartPulse,
  Loader2,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserRound,
} from 'lucide-react'
import { Button } from '../components/ui/button'
import { ScrollArea } from '../components/ui/scroll-area'
import { Textarea } from '../components/ui/textarea'
import { fetchDoctorById } from '../lib/doctors'

type DoctorChatData = {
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

type ChatMessage = {
  id: string
  role: 'patient' | 'doctor' | 'system'
  content: string
  createdAt: string
}

const patientHistory = {
  name: 'Iskandar Rahman',
  age: 34,
  conditions: ['Seasonal allergies', 'Borderline blood pressure'],
  allergies: ['Penicillin', 'Dust sensitivity'],
  medications: ['Loratadine as needed', 'Vitamin D'],
  recentSymptoms: ['Mild chest tightness after exercise', 'Occasional fatigue', 'Sleep disruption'],
  previousVisits: ['Annual wellness review completed last month', 'Cardiology screening recommended if symptoms persist'],
}

const initialMessages: ChatMessage[] = [
  {
    id: 'system-1',
    role: 'system',
    content: 'This consultation chat supports health guidance and care planning. For emergencies, contact local emergency services immediately.',
    createdAt: 'Today, 9:00 AM',
  },
  {
    id: 'doctor-1',
    role: 'doctor',
    content: 'Hello, I am ready to review your symptoms, history, and next steps. Tell me what changed recently and how long it has been happening.',
    createdAt: 'Today, 9:01 AM',
  },
]

function createDoctorReply(doctor: DoctorChatData | null, message: string): ChatMessage {
  const doctorName = doctor?.name ?? 'Your doctor'
  const specialty = doctor?.specialty ?? 'care'
  const symptomFocus = message.trim().length > 0 ? `You mentioned: "${message.trim()}". ` : ''

  return {
    id: `doctor-${Date.now()}`,
    role: 'doctor',
    content: `${symptomFocus}${doctorName} will consider your patient history and ${specialty.toLowerCase()} context. Please note severity, timing, triggers, and any medication changes so the next recommendation can be more precise.`,
    createdAt: 'Just now',
  }
}

function DoctorChatPage() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const [doctor, setDoctor] = useState<DoctorChatData | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [source, setSource] = useState<'loading' | 'backend' | 'mock'>('loading')
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)
  const [draft, setDraft] = useState<string>('')
  const [sending, setSending] = useState<boolean>(false)
  const messagesEndRef = useRef<HTMLDivElement | null>(null)

  const trimmedDraft = draft.trim()
  const canSend = trimmedDraft.length > 0 && !sending

  const historyGroups = useMemo(
    () => [
      { label: 'Known conditions', items: patientHistory.conditions },
      { label: 'Allergies', items: patientHistory.allergies },
      { label: 'Current medications', items: patientHistory.medications },
      { label: 'Recent symptoms', items: patientHistory.recentSymptoms },
      { label: 'Previous visits', items: patientHistory.previousVisits },
    ],
    [],
  )

  useEffect(() => {
    let mounted = true

    async function loadDoctor() {
      setLoading(true)
      try {
        const result = await fetchDoctorById(id ?? '')
        if (!mounted) return
        setDoctor(result.doctor as DoctorChatData | null)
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

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, sending])

  function handleSubmit(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault()

    if (!canSend) return

    const patientMessage: ChatMessage = {
      id: `patient-${Date.now()}`,
      role: 'patient',
      content: trimmedDraft,
      createdAt: 'Just now',
    }

    setMessages((currentMessages) => [...currentMessages, patientMessage])
    setDraft('')
    setSending(true)

    window.setTimeout(() => {
      setMessages((currentMessages) => [...currentMessages, createDoctorReply(doctor, patientMessage.content)])
      setSending(false)
    }, 700)
  }

  function handleComposerKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      handleSubmit()
    }
  }

  return (
    <main className="min-h-screen bg-[var(--app-color-background)] px-4 py-6 text-[var(--app-color-foreground)] sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <header className="sticky top-4 z-20 flex flex-wrap items-center justify-between gap-4 rounded-full border border-[var(--app-color-border)] bg-[var(--app-color-surface)] px-5 py-3 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--app-color-primary)] text-white">
              <HeartPulse className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-semibold text-[var(--app-color-foreground)]">IRIKA</p>
              <p className="text-sm text-[var(--app-color-text-muted)]">Doctor consultation chat</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => navigate(`/doctors/${id ?? ''}`)}>
              <ArrowLeft className="h-4 w-4" />
              Doctor profile
            </Button>
          </div>
        </header>

        {loading ? (
          <div className="flex items-center justify-center rounded-[2rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface)] px-6 py-16 text-[var(--app-color-text-muted)]">
            <div className="flex items-center gap-3">
              <Loader2 className="h-5 w-5 animate-spin" />
              Loading consultation workspace...
            </div>
          </div>
        ) : null}

        {!loading && !doctor ? (
          <section className="rounded-[2rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface)] p-8 shadow-sm">
            <div className="max-w-xl space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                <Stethoscope className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl font-semibold text-[var(--app-color-foreground)]">Doctor not found</h1>
                <p className="mt-2 text-base leading-7 text-[var(--app-color-text-muted)]">
                  This consultation room could not be opened because the selected doctor ID does not match an available profile.
                </p>
              </div>
              <Button onClick={() => navigate('/doctors')}>Back to doctors</Button>
            </div>
          </section>
        ) : null}

        {!loading && doctor ? (
          <section className="grid min-h-[calc(100vh-9rem)] gap-5 lg:grid-cols-[340px_minmax(0,1fr)]">
            <aside className="order-2 flex flex-col gap-4 lg:order-1">
              <div className="rounded-[1.5rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface)] p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-100 text-sm font-semibold text-sky-700">
                    {doctor.avatar}
                  </div>
                  <div>
                    <h2 className="font-semibold text-[var(--app-color-foreground)]">{doctor.name}</h2>
                    <p className="text-sm text-[var(--app-color-text-muted)]">{doctor.profession}</p>
                  </div>
                </div>
                <div className="mt-4 grid gap-3 text-sm">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 font-medium text-emerald-700">
                    {doctor.status}
                  </div>
                  <div className="rounded-xl border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] p-3 text-[var(--app-color-text-muted)]">
                    <p className="font-medium text-[var(--app-color-foreground)]">{doctor.specialty}</p>
                    <p className="mt-1 leading-6">{doctor.focus}</p>
                  </div>
                  <div className="flex items-center gap-2 text-[var(--app-color-text-muted)]">
                    <UserRound className="h-4 w-4 text-sky-600" />
                    {doctor.experience}
                  </div>
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface)] p-5 shadow-sm">
                <div className="flex items-center gap-2">
                  <ClipboardList className="h-5 w-5 text-sky-600" />
                  <h2 className="font-semibold text-[var(--app-color-foreground)]">Patient history</h2>
                </div>
                <div className="mt-4 rounded-xl border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] p-3">
                  <p className="font-medium text-[var(--app-color-foreground)]">{patientHistory.name}</p>
                  <p className="text-sm text-[var(--app-color-text-muted)]">{patientHistory.age} years old</p>
                </div>
                <div className="mt-4 space-y-4">
                  {historyGroups.map((group) => (
                    <div key={group.label}>
                      <p className="text-sm font-medium text-[var(--app-color-foreground)]">{group.label}</p>
                      <ul className="mt-2 space-y-1.5 text-sm leading-6 text-[var(--app-color-text-muted)]">
                        {group.items.map((item) => (
                          <li key={item} className="rounded-lg bg-[var(--app-color-surface-muted)] px-3 py-2">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            <div className="order-1 flex min-h-[720px] flex-col overflow-hidden rounded-[1.5rem] border border-[var(--app-color-border)] bg-[var(--app-color-surface)] shadow-sm lg:order-2">
              <div className="border-b border-[var(--app-color-border)] bg-[var(--app-color-surface)] p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-100 text-sm font-semibold text-sky-700">
                      {doctor.avatar}
                    </div>
                    <div>
                      <h1 className="text-xl font-semibold text-[var(--app-color-foreground)]">{doctor.name}</h1>
                      <p className="text-sm text-[var(--app-color-text-muted)]">{doctor.specialty} consultation</p>
                    </div>
                  </div>
                  <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] px-3 py-2 text-sm text-[var(--app-color-text-muted)]">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    {source === 'mock' ? 'Mock doctor data' : 'Connected doctor data'}
                  </div>
                </div>
              </div>

              <ScrollArea className="flex-1">
                <div className="space-y-4 p-5">
                  <div className="rounded-2xl border border-sky-100 bg-sky-50 p-4 text-sm leading-6 text-sky-900">
                    <div className="mb-2 flex items-center gap-2 font-medium">
                      <Sparkles className="h-4 w-4" />
                      Start with symptoms, timing, severity, and what you already tried.
                    </div>
                    {doctor.description}
                  </div>

                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={
                        message.role === 'patient'
                          ? 'flex justify-end'
                          : message.role === 'system'
                            ? 'flex justify-center'
                            : 'flex justify-start'
                      }
                    >
                      <div
                        className={
                          message.role === 'patient'
                            ? 'max-w-[82%] rounded-2xl bg-[var(--app-color-primary)] px-4 py-3 text-sm leading-6 text-white shadow-sm'
                            : message.role === 'system'
                              ? 'max-w-[88%] rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900'
                              : 'max-w-[82%] rounded-2xl border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] px-4 py-3 text-sm leading-6 text-[var(--app-color-foreground)]'
                        }
                      >
                        <p>{message.content}</p>
                        <p className={message.role === 'patient' ? 'mt-2 text-xs text-white/75' : 'mt-2 text-xs text-[var(--app-color-text-muted)]'}>
                          {message.createdAt}
                        </p>
                      </div>
                    </div>
                  ))}

                  {sending ? (
                    <div className="flex justify-start">
                      <div className="inline-flex items-center gap-2 rounded-2xl border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] px-4 py-3 text-sm text-[var(--app-color-text-muted)]">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Doctor is reviewing your message...
                      </div>
                    </div>
                  ) : null}
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              <form onSubmit={handleSubmit} className="border-t border-[var(--app-color-border)] bg-[var(--app-color-surface)] p-4">
                <label htmlFor="doctor-chat-message" className="sr-only">
                  Message your doctor
                </label>
                <div className="flex items-end gap-3 rounded-2xl border border-[var(--app-color-border)] bg-[var(--app-color-surface-muted)] p-2 focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-500/20">
                  <MessageCircle className="mb-3 ml-2 h-5 w-5 shrink-0 text-sky-600" />
                  <Textarea
                    id="doctor-chat-message"
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    onKeyDown={handleComposerKeyDown}
                    placeholder="Message your doctor..."
                    className="max-h-36 min-h-[52px] resize-none border-0 bg-transparent px-0 py-3 shadow-none focus:border-0 focus:ring-0"
                  />
                  <Button type="submit" size="icon" disabled={!canSend} aria-label="Send message" className="mb-1 shrink-0">
                    {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  </Button>
                </div>
                <p className="mt-2 text-center text-xs text-[var(--app-color-text-muted)]">
                  AI-assisted guidance is not a substitute for emergency or in-person medical care.
                </p>
              </form>
            </div>
          </section>
        ) : null}
      </div>
    </main>
  )
}

export default DoctorChatPage
