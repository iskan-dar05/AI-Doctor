import { api } from './axios'


type Doctor = {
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

type DoctorPayload = Partial<Doctor> & {
  id?: number | string
  _id?: number | string
  doctor_id?: number | string
  name?: string
  full_name?: string
  specialty?: string
  profession?: string
  description?: string
  bio?: string
  status?: string
  availability?: string
  rating?: string | number
  reviewCount?: string | number
  experience?: string
  location?: string
  focus?: string
  avatar?: string
}

const mockDoctors: Doctor[] = [
  {
    id: 1,
    name: 'Dr. Maya Chen',
    specialty: 'Cardiology',
    profession: 'Senior Cardiologist',
    description: 'Specializes in preventive heart health and AI-guided care planning for patients with complex cardiovascular needs.',
    status: 'Available today',
    rating: '4.9',
    reviewCount: '120 reviews',
    experience: '12 years',
    location: 'Remote & in-clinic',
    focus: 'Heart health, recovery planning, preventive screening',
    avatar: 'MC',
  },
  {
    id: 2,
    name: 'Dr. Aiden Brooks',
    specialty: 'General Medicine',
    profession: 'Family Medicine Physician',
    description: 'Provides calm, practical support for everyday wellness questions, follow-ups, and general care coordination.',
    status: 'Online now',
    rating: '4.8',
    reviewCount: '96 reviews',
    experience: '9 years',
    location: 'Virtual consults',
    focus: 'Wellness guidance, follow-up care, symptom triage',
    avatar: 'AB',
  },
  {
    id: 3,
    name: 'Dr. Sofia Patel',
    specialty: 'Neurology',
    profession: 'Neurology Specialist',
    description: 'Helps patients understand neurological symptoms and connects them with structured next-step care support.',
    status: 'New bookings',
    rating: '5.0',
    reviewCount: '142 reviews',
    experience: '14 years',
    location: 'Hybrid visits',
    focus: 'Neurological symptoms, recovery support, care coordination',
    avatar: 'SP',
  },
  {
    id: 4,
    name: 'Dr. Noah Rivera',
    specialty: 'Pediatrics',
    profession: 'Pediatric Care Specialist',
    description: 'Supports families with approachable guidance for pediatric care questions and follow-up planning.',
    status: 'Weekend slots',
    rating: '4.7',
    reviewCount: '88 reviews',
    experience: '11 years',
    location: 'Clinic & virtual',
    focus: 'Pediatric wellness, family guidance, routine support',
    avatar: 'NR',
  },
]

function normalizeDoctor(doctor: DoctorPayload): Doctor {
  const displayName = doctor.name ?? doctor.full_name ?? 'Doctor'

  return {
    id: doctor.id ?? doctor._id ?? doctor.doctor_id ?? 0,
    name: displayName,
    specialty: doctor.specialty ?? doctor.profession ?? 'Specialist',
    profession: doctor.profession ?? doctor.specialty ?? 'Specialist',
    description: doctor.description ?? doctor.bio ?? 'Professional care support available through IRIKA.',
    status: doctor.status ?? doctor.availability ?? 'Available',
    rating: String(doctor.rating ?? '4.8'),
    reviewCount: String(doctor.reviewCount ?? 'New patients'),
    experience: doctor.experience ?? 'Experienced specialist',
    location: doctor.location ?? 'Available remotely',
    focus: doctor.focus ?? 'Patient support and care guidance',
    avatar: doctor.avatar ?? (displayName ? displayName.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase() : 'DR'),
  }
}

function normalizeDoctors(doctors: unknown[]): Doctor[] {
  return (Array.isArray(doctors) ? doctors : []).map((doctor) => normalizeDoctor(doctor as DoctorPayload))
}

async function fetchDoctors() {
  try {
    const response = await api.get('/doctors')
    const payload = response.data
    const doctors = Array.isArray(payload) ? payload : payload?.doctors ?? []
    return {
      doctors: normalizeDoctors(doctors),
      source: 'backend',
    }
  } catch (error) {
    console.error('Unable to fetch doctors from backend, using mock data.', error)
    return {
      doctors: mockDoctors.map(normalizeDoctor),
      source: 'mock',
    }
  }
}

async function fetchDoctorById(id: string) {
  try {
    const response = await api.get(`/doctors/${id}`)
    const doctor = response.data
    return {
      doctor: normalizeDoctor(doctor),
      source: 'backend',
    }
  } catch (error) {
    console.error(`Unable to fetch doctor ${id} from backend, using mock data.`, error)
    const fallback = mockDoctors.find((item) => String(item.id) === String(id))
    return {
      doctor: fallback ? normalizeDoctor(fallback) : null,
      source: 'mock',
    }
  }
}

export { fetchDoctorById, fetchDoctors }
