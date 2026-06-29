import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Calendar as CalendarIcon,
  Clock,
  User,
  Stethoscope,
  Plus,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  MoreVertical,
  Download,
  Printer,
  Users,
  Activity
} from 'lucide-react'

interface Shift {
  id: string
  date: string
  time: string
  nurse: string
  role: string
  department: string
  status: 'Asignado' | 'En curso' | 'Completado'
  patients: number
}

interface Appointment {
  id: string
  time: string
  patient: string
  doctor: string
  type: string
  status: 'Pendiente' | 'En curso' | 'Completado'
  room: string
}

const Schedule: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [view, setView] = useState<'day' | 'week' | 'month'>('day')

  // Datos de ejemplo
  const shifts: Shift[] = [
    {
      id: 'S001',
      date: '2024-01-20',
      time: '07:00 - 15:00',
      nurse: 'Laura Martínez',
      role: 'Enfermera Jefe',
      department: 'UCI',
      status: 'En curso',
      patients: 4
    },
    {
      id: 'S002',
      date: '2024-01-20',
      time: '07:00 - 15:00',
      nurse: 'Carlos Ruiz',
      role: 'Enfermero',
      department: 'Urgencias',
      status: 'Asignado',
      patients: 6
    },
    {
      id: 'S003',
      date: '2024-01-20',
      time: '15:00 - 23:00',
      nurse: 'María Pérez',
      role: 'Enfermera',
      department: 'Maternidad',
      status: 'Asignado',
      patients: 3
    },
    {
      id: 'S004',
      date: '2024-01-20',
      time: '23:00 - 07:00',
      nurse: 'Ana Torres',
      role: 'Enfermera',
      department: 'UCI',
      status: 'Asignado',
      patients: 2
    },
  ]

  const appointments: Appointment[] = [
    {
      id: 'A001',
      time: '08:00',
      patient: 'María González',
      doctor: 'Dr. Carlos Méndez',
      type: 'Consulta',
      status: 'Completado',
      room: '201'
    },
    {
      id: 'A002',
      time: '09:30',
      patient: 'Pedro Gómez',
      doctor: 'Dra. Elena Rodríguez',
      type: 'Procedimiento',
      status: 'En curso',
      room: 'UCI-3'
    },
    {
      id: 'A003',
      time: '11:00',
      patient: 'Ana Martínez',
      doctor: 'Dr. Roberto Sánchez',
      type: 'Seguimiento',
      status: 'Pendiente',
      room: '401'
    },
    {
      id: 'A004',
      time: '14:00',
      patient: 'José Ramírez',
      doctor: 'Dra. Ana Torres',
      type: 'Consulta',
      status: 'Pendiente',
      room: '305'
    },
    {
      id: 'A005',
      time: '16:30',
      patient: 'Sofía López',
      doctor: 'Dr. Luis Fernández',
      type: 'Revisión',
      status: 'Pendiente',
      room: '105'
    },
  ]

  const getStatusColor = (status: string) => {
    const colors = {
      'Asignado': 'bg-info-500/20 text-info-700 border-info-200',
      'En curso': 'bg-warning-500/20 text-warning-700 border-warning-200',
      'Completado': 'bg-success-500/20 text-success-700 border-success-200',
      'Pendiente': 'bg-warning-500/20 text-warning-700 border-warning-200'
    }
    return colors[status as keyof typeof colors] || colors['Pendiente']
  }

  const getStatusIcon = (status: string) => {
    const icons = {
      'Asignado': Clock,
      'En curso': Activity,
      'Completado': CheckCircle,
      'Pendiente': AlertCircle
    }
    return icons[status as keyof typeof icons] || Clock
  }

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startDayOfWeek = firstDay.getDay()
    
    const days = []
    for (let i = 0; i < startDayOfWeek; i++) {
      days.push(null)
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i)
    }
    return days
  }

  const changeMonth = (increment: number) => {
    const newDate = new Date(currentDate)
    newDate.setMonth(newDate.getMonth() + increment)
    setCurrentDate(newDate)
  }

  const weekDays = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']
  const monthName = currentDate.toLocaleString('es-ES', { month: 'long' })
  const year = currentDate.getFullYear()
  const days = getDaysInMonth(currentDate)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-primary-800">Agenda y Turnos</h2>
          <p className="text-sm text-primary-500">Gestión de horarios y citas médicas</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 py-2 bg-gradient-to-r from-primary-500 to-secondary-600 rounded-lg text-sm font-medium text-white flex items-center gap-2 shadow-lg shadow-primary-500/20"
        >
          <Plus className="w-4 h-4" />
          Nueva Cita
        </motion.button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div 
          className="bg-white/80 backdrop-blur-sm border border-primary-100 rounded-xl p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary-500/10">
              <CalendarIcon className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <p className="text-sm text-primary-500">Turnos Hoy</p>
              <p className="text-xl font-bold text-primary-800">{shifts.length}</p>
            </div>
          </div>
        </motion.div>
        <motion.div 
          className="bg-white/80 backdrop-blur-sm border border-primary-100 rounded-xl p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-warning-500/10">
              <Clock className="w-5 h-5 text-warning-600" />
            </div>
            <div>
              <p className="text-sm text-primary-500">Citas Pendientes</p>
              <p className="text-xl font-bold text-primary-800">
                {appointments.filter(a => a.status === 'Pendiente').length}
              </p>
            </div>
          </div>
        </motion.div>
        <motion.div 
          className="bg-white/80 backdrop-blur-sm border border-primary-100 rounded-xl p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-success-500/10">
              <Users className="w-5 h-5 text-success-600" />
            </div>
            <div>
              <p className="text-sm text-primary-500">Pacientes Atendidos</p>
              <p className="text-xl font-bold text-primary-800">12</p>
            </div>
          </div>
        </motion.div>
        <motion.div 
          className="bg-white/80 backdrop-blur-sm border border-primary-100 rounded-xl p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-info-500/10">
              <Activity className="w-5 h-5 text-info-600" />
            </div>
            <div>
              <p className="text-sm text-primary-500">Camas Ocupadas</p>
              <p className="text-xl font-bold text-primary-800">78%</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Calendar Controls */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => changeMonth(-1)}
            className="p-2 bg-white/80 border border-primary-200 rounded-lg hover:bg-primary-50 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-primary-600" />
          </motion.button>
          <h3 className="text-lg font-semibold text-primary-800">
            {monthName.charAt(0).toUpperCase() + monthName.slice(1)} {year}
          </h3>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => changeMonth(1)}
            className="p-2 bg-white/80 border border-primary-200 rounded-lg hover:bg-primary-50 transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-primary-600" />
          </motion.button>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-white/80 border border-primary-200 rounded-lg p-1">
            {['day', 'week', 'month'].map((v) => (
              <button
                key={v}
                onClick={() => setView(v as typeof view)}
                className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                  view === v
                    ? 'bg-primary-500 text-white'
                    : 'text-primary-600 hover:bg-primary-50'
                }`}
              >
                {v === 'day' ? 'Día' : v === 'week' ? 'Semana' : 'Mes'}
              </button>
            ))}
          </div>
          <button className="p-2 bg-white/80 border border-primary-200 rounded-lg hover:bg-primary-50 transition-colors">
            <Download className="w-4 h-4 text-primary-600" />
          </button>
          <button className="p-2 bg-white/80 border border-primary-200 rounded-lg hover:bg-primary-50 transition-colors">
            <Printer className="w-4 h-4 text-primary-600" />
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white/80 backdrop-blur-sm border border-primary-100 rounded-xl overflow-hidden">
        <div className="grid grid-cols-7 gap-px bg-primary-100">
          {weekDays.map((day) => (
            <div key={day} className="bg-primary-50 p-3 text-center">
              <span className="text-sm font-medium text-primary-600">{day}</span>
            </div>
          ))}
          {days.map((day, index) => (
            <div
              key={index}
              className={`bg-white p-3 min-h-[100px] transition-colors ${
                day === new Date().getDate() && 
                currentDate.getMonth() === new Date().getMonth() &&
                currentDate.getFullYear() === new Date().getFullYear()
                  ? 'bg-primary-50/50'
                  : ''
              }`}
            >
              {day && (
                <>
                  <span className={`text-sm font-medium ${
                    day === new Date().getDate() && 
                    currentDate.getMonth() === new Date().getMonth() &&
                    currentDate.getFullYear() === new Date().getFullYear()
                      ? 'text-primary-700'
                      : 'text-primary-600'
                  }`}>
                    {day}
                  </span>
                  <div className="mt-1 space-y-1">
                    {/* Event indicators */}
                    {day === 20 && (
                      <div className="p-1 bg-primary-500/10 rounded text-xs text-primary-600">
                        <span className="inline-block w-1.5 h-1.5 bg-primary-500 rounded-full mr-1" />
                        3 citas
                      </div>
                    )}
                    {day === 15 && (
                      <div className="p-1 bg-warning-500/10 rounded text-xs text-warning-600">
                        <span className="inline-block w-1.5 h-1.5 bg-warning-500 rounded-full mr-1" />
                        Emergencia
                      </div>
                    )}
                    {day === 25 && (
                      <div className="p-1 bg-success-500/10 rounded text-xs text-success-600">
                        <span className="inline-block w-1.5 h-1.5 bg-success-500 rounded-full mr-1" />
                        Cirugía
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Today's Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Turnos */}
        <motion.div 
          className="bg-white/80 backdrop-blur-sm border border-primary-100 rounded-xl p-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-primary-800">Turnos de Hoy</h3>
              <p className="text-sm text-primary-500">Personal asignado</p>
            </div>
            <Users className="w-5 h-5 text-primary-400" />
          </div>
          <div className="space-y-3">
            {shifts.map((shift) => {
              const StatusIcon = getStatusIcon(shift.status)
              return (
                <motion.div
                  key={shift.id}
                  whileHover={{ scale: 1.02 }}
                  className="p-3 bg-primary-50/50 rounded-lg border border-primary-100"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-400 to-secondary-500 flex items-center justify-center text-white font-bold text-sm">
                        {shift.nurse.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-primary-800">{shift.nurse}</p>
                        <p className="text-xs text-primary-500">{shift.role}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(shift.status)} flex items-center gap-1`}>
                      <StatusIcon className="w-3 h-3" />
                      {shift.status}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-primary-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {shift.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <Activity className="w-3 h-3" />
                      {shift.department}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {shift.patients} pacientes
                    </span>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Citas */}
        <motion.div 
          className="bg-white/80 backdrop-blur-sm border border-primary-100 rounded-xl p-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-primary-800">Citas de Hoy</h3>
              <p className="text-sm text-primary-500">Atención a pacientes</p>
            </div>
            <Stethoscope className="w-5 h-5 text-primary-400" />
          </div>
          <div className="space-y-3">
            {appointments.map((appointment) => {
              const StatusIcon = getStatusIcon(appointment.status)
              return (
                <motion.div
                  key={appointment.id}
                  whileHover={{ scale: 1.02 }}
                  className="p-3 bg-primary-50/50 rounded-lg border border-primary-100"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-primary-800">{appointment.patient}</p>
                      <p className="text-xs text-primary-500">{appointment.doctor}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)} flex items-center gap-1`}>
                      <StatusIcon className="w-3 h-3" />
                      {appointment.status}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-primary-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {appointment.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <CalendarIcon className="w-3 h-3" />
                      {appointment.type}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      Hab. {appointment.room}
                    </span>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Schedule