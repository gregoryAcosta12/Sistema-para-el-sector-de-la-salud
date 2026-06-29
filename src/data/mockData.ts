import type { Patient, Emergency, Ticket, Staff } from '../../src/types'

export const patients: Patient[] = [
  {
    id: 'P001',
    name: 'María González',
    age: 67,
    gender: 'Femenino',
    condition: 'Diabetes Tipo 2',
    priority: 'Alta',
    room: '201',
    bed: 'A',
    admissionDate: '2024-01-15',
    doctor: 'Dr. Carlos Méndez',
    nurse: 'Laura Martínez',
    diagnosis: 'Diabetes mellitus tipo 2 con complicaciones',
    medications: [
      {
        id: 'M001',
        name: 'Metformina',
        dosage: '500mg',
        frequency: 'Cada 12 horas',
        startDate: '2024-01-15',
        status: 'Activo'
      },
      {
        id: 'M002',
        name: 'Insulina Lantus',
        dosage: '10 UI',
        frequency: 'Cada 24 horas',
        startDate: '2024-01-16',
        status: 'Activo'
      }
    ],
    vitalSigns: [
      {
        date: '2024-01-20',
        time: '08:00',
        temperature: 36.8,
        heartRate: 72,
        bloodPressure: '130/85',
        respiratoryRate: 16,
        oxygenSaturation: 98,
        painLevel: 2
      },
      {
        date: '2024-01-20',
        time: '16:00',
        temperature: 37.2,
        heartRate: 78,
        bloodPressure: '135/88',
        respiratoryRate: 18,
        oxygenSaturation: 97,
        painLevel: 3
      }
    ],
    status: 'En tratamiento',
    allergies: ['Penicilina'],
    notes: 'Paciente requiere monitoreo constante de glucosa'
  },
  {
    id: 'P002',
    name: 'José Ramírez',
    age: 45,
    gender: 'Masculino',
    condition: 'Hipertensión',
    priority: 'Media',
    room: '305',
    bed: 'B',
    admissionDate: '2024-01-18',
    doctor: 'Dra. Ana Torres',
    nurse: 'Carlos Ruiz',
    diagnosis: 'Hipertensión arterial grado 2',
    medications: [
      {
        id: 'M003',
        name: 'Enalapril',
        dosage: '10mg',
        frequency: 'Cada 24 horas',
        startDate: '2024-01-18',
        status: 'Activo'
      }
    ],
    vitalSigns: [
      {
        date: '2024-01-20',
        time: '09:00',
        temperature: 36.6,
        heartRate: 82,
        bloodPressure: '145/92',
        respiratoryRate: 17,
        oxygenSaturation: 98,
        painLevel: 1
      }
    ],
    status: 'Admitido',
    allergies: [],
    notes: 'Control de presión cada 4 horas'
  },
  {
    id: 'P003',
    name: 'Ana Martínez',
    age: 34,
    gender: 'Femenino',
    condition: 'Embarazo de alto riesgo',
    priority: 'Alta',
    room: '401',
    bed: 'C',
    admissionDate: '2024-01-19',
    doctor: 'Dr. Roberto Sánchez',
    nurse: 'María Pérez',
    diagnosis: 'Embarazo de 32 semanas con preeclampsia',
    medications: [
      {
        id: 'M004',
        name: 'Sulfato de magnesio',
        dosage: '4g',
        frequency: 'Cada 24 horas',
        startDate: '2024-01-19',
        status: 'Activo'
      }
    ],
    vitalSigns: [
      {
        date: '2024-01-20',
        time: '10:00',
        temperature: 37.0,
        heartRate: 88,
        bloodPressure: '150/95',
        respiratoryRate: 20,
        oxygenSaturation: 97,
        painLevel: 4
      }
    ],
    status: 'En tratamiento',
    allergies: ['Sulfas'],
    notes: 'Monitoreo fetal continuo'
  },
  {
    id: 'P004',
    name: 'Pedro Gómez',
    age: 72,
    gender: 'Masculino',
    condition: 'COVID-19',
    priority: 'Alta',
    room: 'UCI-3',
    bed: 'A',
    admissionDate: '2024-01-17',
    doctor: 'Dra. Elena Rodríguez',
    nurse: 'Juan Pérez',
    diagnosis: 'Neumonía viral por COVID-19',
    medications: [
      {
        id: 'M005',
        name: 'Remdesivir',
        dosage: '200mg',
        frequency: 'Cada 24 horas',
        startDate: '2024-01-17',
        status: 'Activo'
      },
      {
        id: 'M006',
        name: 'Dexametasona',
        dosage: '6mg',
        frequency: 'Cada 24 horas',
        startDate: '2024-01-17',
        status: 'Activo'
      }
    ],
    vitalSigns: [
      {
        date: '2024-01-20',
        time: '11:00',
        temperature: 38.2,
        heartRate: 95,
        bloodPressure: '125/80',
        respiratoryRate: 24,
        oxygenSaturation: 92,
        painLevel: 5
      }
    ],
    status: 'En tratamiento',
    allergies: [],
    notes: 'Paciente en aislamiento, requiere monitoreo de oxígeno'
  },
  {
    id: 'P005',
    name: 'Sofía López',
    age: 28,
    gender: 'Femenino',
    condition: 'Infección urinaria',
    priority: 'Baja',
    room: '105',
    bed: 'B',
    admissionDate: '2024-01-19',
    doctor: 'Dr. Luis Fernández',
    nurse: 'Carmen Díaz',
    diagnosis: 'Infección del tracto urinario severa',
    medications: [
      {
        id: 'M007',
        name: 'Ciprofloxacino',
        dosage: '500mg',
        frequency: 'Cada 12 horas',
        startDate: '2024-01-19',
        status: 'Activo'
      }
    ],
    vitalSigns: [
      {
        date: '2024-01-20',
        time: '08:00',
        temperature: 37.8,
        heartRate: 75,
        bloodPressure: '120/78',
        respiratoryRate: 16,
        oxygenSaturation: 99,
        painLevel: 3
      }
    ],
    status: 'Admitido',
    allergies: ['Penicilina'],
    notes: 'Aumentar ingesta de líquidos'
  },
  {
    id: 'P006',
    name: 'Miguel Ángel Santos',
    age: 58,
    gender: 'Masculino',
    condition: 'Infarto agudo al miocardio',
    priority: 'Alta',
    room: 'UCI-1',
    bed: 'B',
    admissionDate: '2024-01-20',
    doctor: 'Dr. Carlos Méndez',
    nurse: 'Laura Martínez',
    diagnosis: 'Infarto agudo al miocardio (IAM)',
    medications: [
      {
        id: 'M008',
        name: 'Aspirina',
        dosage: '300mg',
        frequency: 'Cada 24 horas',
        startDate: '2024-01-20',
        status: 'Activo'
      },
      {
        id: 'M009',
        name: 'Clopidogrel',
        dosage: '75mg',
        frequency: 'Cada 24 horas',
        startDate: '2024-01-20',
        status: 'Activo'
      }
    ],
    vitalSigns: [
      {
        date: '2024-01-20',
        time: '13:00',
        temperature: 36.5,
        heartRate: 110,
        bloodPressure: '140/90',
        respiratoryRate: 22,
        oxygenSaturation: 96,
        painLevel: 7
      }
    ],
    status: 'En tratamiento',
    allergies: [],
    notes: 'Monitoreo cardíaco continuo'
  }
]

export const emergencies: Emergency[] = [
  {
    id: 'E001',
    code: 'Rojo',
    type: 'Paro cardíaco',
    description: 'Paciente en la sala de espera presenta paro cardíaco',
    location: 'Sala de espera principal',
    timestamp: '2024-01-20 09:30',
    status: 'Activa',
    priority: 'Crítica',
    assignedStaff: ['Dr. Carlos Méndez', 'Laura Martínez']
  },
  {
    id: 'E002',
    code: 'Amarillo',
    type: 'Accidente automovilístico',
    description: 'Múltiples víctimas por accidente en la autopista',
    location: 'Urgencias',
    timestamp: '2024-01-20 08:15',
    status: 'Activa',
    priority: 'Urgente',
    assignedStaff: ['Dra. Ana Torres', 'Carlos Ruiz', 'María Pérez']
  },
  {
    id: 'E003',
    code: 'Verde',
    type: 'Caída de paciente',
    description: 'Paciente se cayó en la habitación 305',
    location: 'Habitación 305',
    timestamp: '2024-01-20 07:45',
    status: 'Controlada',
    priority: 'Menor',
    assignedStaff: ['Carlos Ruiz']
  }
]

export const tickets: Ticket[] = [
  {
    id: 'T001',
    patientId: 'P001',
    patientName: 'María González',
    type: 'Consulta',
    priority: 'Alta',
    description: 'Paciente presenta dolor torácico, requiere evaluación inmediata',
    status: 'En proceso',
    createdAt: '2024-01-20 10:00',
    updatedAt: '2024-01-20 10:30',
    assignedTo: 'Laura Martínez',
    comments: [
      {
        id: 'C001',
        author: 'Laura Martínez',
        text: 'Realizando ECG de emergencia',
        timestamp: '2024-01-20 10:15'
      }
    ]
  },
  {
    id: 'T002',
    patientId: 'P004',
    patientName: 'Pedro Gómez',
    type: 'Emergencia',
    priority: 'Alta',
    description: 'Deterioro respiratorio, requiere soporte ventilatorio',
    status: 'Abierto',
    createdAt: '2024-01-20 09:30',
    updatedAt: '2024-01-20 09:30',
    assignedTo: 'Juan Pérez',
    comments: []
  },
  {
    id: 'T003',
    patientId: 'P003',
    patientName: 'Ana Martínez',
    type: 'Seguimiento',
    priority: 'Media',
    description: 'Control de presión arterial y monitoreo fetal',
    status: 'Pendiente',
    createdAt: '2024-01-20 08:00',
    updatedAt: '2024-01-20 08:00',
    assignedTo: 'María Pérez',
    comments: []
  }
]
export const staff: Staff[] = [
  {
    id: 'S001',
    name: 'Laura Martínez',
    role: 'Enfermera',
    specialization: 'Cuidados Intensivos',
    shift: 'Mañana',
    status: 'Disponible',
    department: 'UCI',
    phone: '+34 612 345 678',
    email: 'laura.m@hospital.com'
  },
  {
    id: 'S002',
    name: 'Carlos Ruiz',
    role: 'Enfermera',  // ← Cambiado de 'Enfermero' a 'Enfermera'
    specialization: 'Urgencias',
    shift: 'Tarde',
    status: 'Ocupado',
    department: 'Urgencias',
    phone: '+34 623 456 789',
    email: 'carlos.r@hospital.com'
  },
  {
    id: 'S003',
    name: 'María Pérez',
    role: 'Enfermera',
    specialization: 'Ginecología',
    shift: 'Noche',
    status: 'Descanso',
    department: 'Maternidad',
    phone: '+34 634 567 890',
    email: 'maria.p@hospital.com'
  }
]