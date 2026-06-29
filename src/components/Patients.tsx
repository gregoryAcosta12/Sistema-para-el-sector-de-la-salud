import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  UserPlus,
  Eye,
  Edit,
  MoreVertical,
  Phone,
  Mail,
  Calendar,
  MapPin,
  Heart,
  Stethoscope,
  Droplet,
  Activity,
  Clock,
  CheckCircle,
  AlertCircle,
  Download,
  X
} from 'lucide-react'
import { patients } from '../data/mockData'
import type { Patient } from '../../src/types'  

const Patients: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterPriority, setFilterPriority] = useState('all')
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)
  const [showDetails, setShowDetails] = useState(false)

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          patient.condition.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          patient.diagnosis.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || patient.status === filterStatus
    const matchesPriority = filterPriority === 'all' || patient.priority === filterPriority
    return matchesSearch && matchesStatus && matchesPriority
  })

  const getPriorityColor = (priority: string) => {
    const colors = {
      'Alta': 'bg-emergency-500/20 text-emergency-700 border-emergency-200',
      'Media': 'bg-warning-500/20 text-warning-700 border-warning-200',
      'Baja': 'bg-success-500/20 text-success-700 border-success-200'
    }
    return colors[priority as keyof typeof colors] || colors['Baja']
  }

  const getStatusColor = (status: string) => {
    const colors = {
      'Admitido': 'bg-primary-500/20 text-primary-700 border-primary-200',
      'En espera': 'bg-warning-500/20 text-warning-700 border-warning-200',
      'En tratamiento': 'bg-info-500/20 text-info-700 border-info-200',
      'Dado de alta': 'bg-success-500/20 text-success-700 border-success-200'
    }
    return colors[status as keyof typeof colors] || colors['Admitido']
  }

  const getPriorityIcon = (priority: string) => {
    const icons = {
      'Alta': AlertCircle,
      'Media': Clock,
      'Baja': CheckCircle
    }
    return icons[priority as keyof typeof icons] || CheckCircle
  }

  const getStatusIcon = (status: string) => {
    const icons = {
      'Admitido': Heart,
      'En espera': Clock,
      'En tratamiento': Activity,
      'Dado de alta': CheckCircle
    }
    return icons[status as keyof typeof icons] || Heart
  }

  const stats = [
    { label: 'Total Pacientes', value: patients.length, icon: Users, color: 'primary' },
    { label: 'En Tratamiento', value: patients.filter(p => p.status === 'En tratamiento').length, icon: Activity, color: 'info' },
    { label: 'Alta Prioridad', value: patients.filter(p => p.priority === 'Alta').length, icon: AlertCircle, color: 'emergency' },
    { label: 'Dados de Alta', value: patients.filter(p => p.status === 'Dado de alta').length, icon: CheckCircle, color: 'success' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-primary-800">Gestión de Pacientes</h2>
          <p className="text-sm text-primary-500">Administra y monitorea a tus pacientes</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 py-2 bg-gradient-to-r from-primary-500 to-secondary-600 rounded-lg text-sm font-medium text-white flex items-center gap-2 shadow-lg shadow-primary-500/20"
        >
          <UserPlus className="w-4 h-4" />
          Nuevo Paciente
        </motion.button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          const colorClasses = {
            primary: 'bg-primary-500/10 text-primary-600 border-primary-200',
            info: 'bg-info-500/10 text-info-600 border-info-200',
            emergency: 'bg-emergency-500/10 text-emergency-600 border-emergency-200',
            success: 'bg-success-500/10 text-success-600 border-success-200',
          }
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/80 backdrop-blur-sm border border-primary-100 rounded-xl p-4"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-primary-500">{stat.label}</p>
                  <p className="text-xl font-bold text-primary-800">{stat.value}</p>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:flex-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full md:w-64 bg-white/80 border border-primary-200 rounded-lg pl-10 pr-4 py-2 text-sm text-primary-700 placeholder-primary-400 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-200"
              placeholder="Buscar paciente..."
            />
          </div>
          
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-white/80 border border-primary-200 rounded-lg px-4 py-2 text-sm text-primary-700 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-200"
          >
            <option value="all">Todos los estados</option>
            <option value="Admitido">Admitido</option>
            <option value="En espera">En espera</option>
            <option value="En tratamiento">En tratamiento</option>
            <option value="Dado de alta">Dado de alta</option>
          </select>

          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="bg-white/80 border border-primary-200 rounded-lg px-4 py-2 text-sm text-primary-700 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-200"
          >
            <option value="all">Todas las prioridades</option>
            <option value="Alta">Alta</option>
            <option value="Media">Media</option>
            <option value="Baja">Baja</option>
          </select>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 bg-white/80 border border-primary-200 rounded-lg hover:bg-primary-50 transition-colors">
            <Filter className="w-4 h-4 text-primary-600" />
          </button>
          <button className="p-2 bg-white/80 border border-primary-200 rounded-lg hover:bg-primary-50 transition-colors">
            <Download className="w-4 h-4 text-primary-600" />
          </button>
        </div>
      </div>

      {/* Patients Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPatients.map((patient, index) => {
          const PriorityIcon = getPriorityIcon(patient.priority)
          const StatusIcon = getStatusIcon(patient.status)
          return (
            <motion.div
              key={patient.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="bg-white/80 backdrop-blur-sm border border-primary-100 rounded-xl p-6 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary-400 to-secondary-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary-500/20">
                    {patient.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-primary-800">{patient.name}</h3>
                    <p className="text-sm text-primary-500">{patient.age} años • {patient.gender}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button 
                    onClick={() => {
                      setSelectedPatient(patient)
                      setShowDetails(true)
                    }}
                    className="p-1 rounded-lg hover:bg-primary-50 transition-colors"
                  >
                    <Eye className="w-4 h-4 text-primary-400" />
                  </button>
                  <button className="p-1 rounded-lg hover:bg-primary-50 transition-colors">
                    <MoreVertical className="w-4 h-4 text-primary-400" />
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Stethoscope className="w-4 h-4 text-primary-400" />
                  <span className="text-primary-600">{patient.condition}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-primary-400" />
                  <span className="text-primary-600">Habitación {patient.room} - Cama {patient.bed}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-primary-400" />
                  <span className="text-primary-600">Ingreso: {patient.admissionDate}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-primary-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(patient.priority)} flex items-center gap-1`}>
                      <PriorityIcon className="w-3 h-3" />
                      {patient.priority}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(patient.status)} flex items-center gap-1`}>
                      <StatusIcon className="w-3 h-3" />
                      {patient.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button className="p-1 rounded-lg hover:bg-primary-50 transition-colors">
                      <Phone className="w-4 h-4 text-primary-400" />
                    </button>
                    <button className="p-1 rounded-lg hover:bg-primary-50 transition-colors">
                      <Mail className="w-4 h-4 text-primary-400" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Patient Details Modal */}
      {showDetails && selectedPatient && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary-400 to-secondary-500 flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-primary-500/20">
                  {selectedPatient.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary-800">{selectedPatient.name}</h3>
                  <p className="text-sm text-primary-500">ID: {selectedPatient.id}</p>
                </div>
              </div>
              <button 
                onClick={() => setShowDetails(false)}
                className="p-2 rounded-lg hover:bg-primary-50 transition-colors"
              >
                <X className="w-5 h-5 text-primary-400" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="p-3 bg-primary-50 rounded-lg">
                <p className="text-xs text-primary-500">Edad</p>
                <p className="font-medium text-primary-800">{selectedPatient.age} años</p>
              </div>
              <div className="p-3 bg-primary-50 rounded-lg">
                <p className="text-xs text-primary-500">Género</p>
                <p className="font-medium text-primary-800">{selectedPatient.gender}</p>
              </div>
              <div className="p-3 bg-primary-50 rounded-lg">
                <p className="text-xs text-primary-500">Habitación</p>
                <p className="font-medium text-primary-800">{selectedPatient.room} - Cama {selectedPatient.bed}</p>
              </div>
              <div className="p-3 bg-primary-50 rounded-lg">
                <p className="text-xs text-primary-500">Médico</p>
                <p className="font-medium text-primary-800">{selectedPatient.doctor}</p>
              </div>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold text-primary-800 mb-2">Diagnóstico</h4>
              <p className="text-primary-600 bg-primary-50 p-3 rounded-lg">{selectedPatient.diagnosis}</p>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold text-primary-800 mb-2">Medicamentos</h4>
              <div className="space-y-2">
                {selectedPatient.medications.map((med) => (
                  <div key={med.id} className="flex items-center justify-between bg-primary-50 p-3 rounded-lg">
                    <div>
                      <p className="font-medium text-primary-800">{med.name}</p>
                      <p className="text-xs text-primary-500">{med.dosage} • {med.frequency}</p>
                    </div>
                    <span className="text-xs text-success-600 bg-success-500/10 px-2 py-1 rounded-full">
                      {med.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-primary-800 mb-2">Signos Vitales</h4>
              <div className="grid grid-cols-3 gap-2">
                {selectedPatient.vitalSigns.slice(0, 2).map((vital, index) => (
                  <div key={index} className="bg-primary-50 p-3 rounded-lg">
                    <p className="text-xs text-primary-500">{vital.date} {vital.time}</p>
                    <div className="grid grid-cols-2 gap-1 mt-1">
                      <span className="text-xs text-primary-600">Temp: {vital.temperature}°C</span>
                      <span className="text-xs text-primary-600">FC: {vital.heartRate}</span>
                      <span className="text-xs text-primary-600">TA: {vital.bloodPressure}</span>
                      <span className="text-xs text-primary-600">O2: {vital.oxygenSaturation}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <button className="flex-1 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
                Editar Paciente
              </button>
              <button className="px-4 py-2 bg-emergency-500 text-white rounded-lg hover:bg-emergency-600 transition-colors">
                Emergencia
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default Patients