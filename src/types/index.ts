// Tipos de pacientes
export interface Patient {
  id: string
  name: string
  age: number
  gender: 'Masculino' | 'Femenino' | 'Otro'
  condition: string
  priority: 'Alta' | 'Media' | 'Baja'
  room: string
  bed: string
  admissionDate: string
  doctor: string
  nurse: string
  diagnosis: string
  medications: Medication[]
  vitalSigns: VitalSigns[]
  status: 'Admitido' | 'En espera' | 'En tratamiento' | 'Dado de alta'
  allergies: string[]
  notes: string
}

export interface Medication {
  id: string
  name: string
  dosage: string
  frequency: string
  startDate: string
  endDate?: string
  status: 'Activo' | 'Completado' | 'Suspendido'
}

export interface VitalSigns {
  date: string
  time: string
  temperature: number
  heartRate: number
  bloodPressure: string
  respiratoryRate: number
  oxygenSaturation: number
  painLevel: number
}

export interface Emergency {
  id: string
  code: 'Rojo' | 'Amarillo' | 'Verde' | 'Negro'
  type: string
  description: string
  location: string
  timestamp: string
  status: 'Activa' | 'Controlada' | 'Finalizada'
  priority: 'Crítica' | 'Urgente' | 'Menor'
  assignedStaff: string[]
}

export interface Ticket {
  id: string
  patientId: string
  patientName: string
  type: 'Consulta' | 'Emergencia' | 'Procedimiento' | 'Seguimiento'
  priority: 'Alta' | 'Media' | 'Baja'
  description: string
  status: 'Abierto' | 'En proceso' | 'Pendiente' | 'Resuelto'
  createdAt: string
  updatedAt: string
  assignedTo: string
  comments: TicketComment[]
}

export interface TicketComment {
  id: string
  author: string
  text: string
  timestamp: string
}

export interface Staff {
  id: string
  name: string
  role: 'Enfermera' | 'Médico' | 'Especialista' | 'Administrativo'
  specialization: string
  shift: 'Mañana' | 'Tarde' | 'Noche'
  status: 'Disponible' | 'Ocupado' | 'Descanso'
  department: string
  phone: string
  email: string
}