import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  AlertTriangle,
  Ambulance,
  HeartPulse,
  Clock,
  MapPin,
  Users,
  Phone,
  CheckCircle,
  AlertCircle,
  MoreVertical,
  Filter,
  Search,
  Plus,
  Shield,
  Target,
  Activity,
  Bell
} from 'lucide-react'
import { emergencies } from '../data/mockData'

const Emergencies: React.FC = () => {
  const [filterType, setFilterType] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredEmergencies = emergencies.filter(emergency => {
    const matchesSearch = emergency.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          emergency.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || emergency.status === filterType
    return matchesSearch && matchesType
  })

  const getCodeColor = (code: string) => {
    const colors = {
      'Rojo': 'bg-emergency-500/20 text-emergency-700 border-emergency-200',
      'Amarillo': 'bg-warning-500/20 text-warning-700 border-warning-200',
      'Verde': 'bg-success-500/20 text-success-700 border-success-200',
      'Negro': 'bg-primary-500/20 text-primary-700 border-primary-200'
    }
    return colors[code as keyof typeof colors] || colors['Verde']
  }

  const getStatusColor = (status: string) => {
    const colors = {
      'Activa': 'bg-emergency-500 text-white',
      'Controlada': 'bg-warning-500 text-white',
      'Finalizada': 'bg-success-500 text-white'
    }
    return colors[status as keyof typeof colors] || colors['Activa']
  }

  const getStatusIcon = (status: string) => {
    const icons = {
      'Activa': AlertCircle,
      'Controlada': Clock,
      'Finalizada': CheckCircle
    }
    return icons[status as keyof typeof icons] || AlertCircle
  }

  const stats = [
    { label: 'Emergencias Activas', value: emergencies.filter(e => e.status === 'Activa').length, icon: AlertTriangle, color: 'emergency' },
    { label: 'Controladas', value: emergencies.filter(e => e.status === 'Controlada').length, icon: CheckCircle, color: 'warning' },
    { label: 'Personal Asignado', value: 8, icon: Users, color: 'info' },
    { label: 'Tiempo Promedio', value: '24min', icon: Clock, color: 'primary' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-primary-800">Emergencias</h2>
          <p className="text-sm text-primary-500">Monitoreo de emergencias en tiempo real</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 py-2 bg-gradient-to-r from-emergency-500 to-emergency-600 rounded-lg text-sm font-medium text-white flex items-center gap-2 shadow-lg shadow-emergency-500/20 animate-pulse"
        >
          <AlertTriangle className="w-4 h-4" />
          Nueva Emergencia
        </motion.button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          const colorClasses = {
            emergency: 'bg-emergency-500/10 text-emergency-600 border-emergency-200',
            warning: 'bg-warning-500/10 text-warning-600 border-warning-200',
            info: 'bg-info-500/10 text-info-600 border-info-200',
            primary: 'bg-primary-500/10 text-primary-600 border-primary-200',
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

      {/* Alert Banner */}
      <motion.div 
        className="bg-gradient-to-r from-emergency-500/10 to-emergency-600/10 border border-emergency-200 rounded-xl p-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell className="w-6 h-6 text-emergency-500 animate-pulse" />
            <div>
              <p className="font-semibold text-primary-800">Alerta de Emergencia</p>
              <p className="text-sm text-primary-600">Se ha reportado un código rojo en la sala de espera</p>
            </div>
          </div>
          <button className="px-4 py-2 bg-emergency-500 text-white rounded-lg hover:bg-emergency-600 transition-colors text-sm font-medium">
            Ver Detalles
          </button>
        </div>
      </motion.div>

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
              placeholder="Buscar emergencia..."
            />
          </div>
          
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="bg-white/80 border border-primary-200 rounded-lg px-4 py-2 text-sm text-primary-700 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-200"
          >
            <option value="all">Todos los estados</option>
            <option value="Activa">Activa</option>
            <option value="Controlada">Controlada</option>
            <option value="Finalizada">Finalizada</option>
          </select>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 bg-white/80 border border-primary-200 rounded-lg hover:bg-primary-50 transition-colors">
            <Filter className="w-4 h-4 text-primary-600" />
          </button>
          <button className="p-2 bg-white/80 border border-primary-200 rounded-lg hover:bg-primary-50 transition-colors">
            <Target className="w-4 h-4 text-primary-600" />
          </button>
        </div>
      </div>

      {/* Emergencies Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredEmergencies.map((emergency, index) => {
          const StatusIcon = getStatusIcon(emergency.status)
          return (
            <motion.div
              key={emergency.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`bg-white/80 backdrop-blur-sm border rounded-xl p-6 transition-all duration-300 ${
                emergency.code === 'Rojo' && emergency.status === 'Activa' 
                  ? 'border-emergency-300 shadow-lg shadow-emergency-500/10 animate-pulse-slow'
                  : 'border-primary-100'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-xl ${getCodeColor(emergency.code)}`}>
                    <Ambulance className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold text-primary-800">{emergency.type}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCodeColor(emergency.code)}`}>
                        Código {emergency.code}
                      </span>
                    </div>
                    <p className="text-sm text-primary-500 mt-1">{emergency.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(emergency.status)} flex items-center gap-1`}>
                    <StatusIcon className="w-3 h-3" />
                    {emergency.status}
                  </span>
                  <button className="p-1 rounded-lg hover:bg-primary-50 transition-colors">
                    <MoreVertical className="w-4 h-4 text-primary-400" />
                  </button>
                </div>
              </div>

              <div className="mt-4">
                <p className="text-sm text-primary-600">{emergency.description}</p>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1 text-sm text-primary-500">
                  <Clock className="w-4 h-4" />
                  <span>{emergency.timestamp}</span>
                </div>
                <div className="flex items-center gap-1 text-sm text-primary-500">
                  <MapPin className="w-4 h-4" />
                  <span>{emergency.location}</span>
                </div>
                <div className="flex items-center gap-1 text-sm text-primary-500">
                  <Users className="w-4 h-4" />
                  <span>{emergency.assignedStaff.length} asignados</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-primary-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-primary-500">Prioridad:</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      emergency.priority === 'Crítica' 
                        ? 'bg-emergency-500/20 text-emergency-700 border-emergency-200'
                        : emergency.priority === 'Urgente'
                        ? 'bg-warning-500/20 text-warning-700 border-warning-200'
                        : 'bg-success-500/20 text-success-700 border-success-200'
                    }`}>
                      {emergency.priority}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {emergency.assignedStaff.map((staff, idx) => (
                      <div key={idx} className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 text-xs font-medium">
                        {staff.split(' ').map(n => n[0]).join('')}
                      </div>
                    ))}
                    <button className="px-3 py-1 bg-primary-500/10 text-primary-600 rounded-lg text-sm hover:bg-primary-100 transition-colors">
                      Responder
                    </button>
                  </div>
                </div>
              </div>

              {emergency.status === 'Activa' && emergency.code === 'Rojo' && (
                <div className="mt-2 p-2 bg-emergency-500/10 border border-emergency-200 rounded-lg">
                  <p className="text-xs text-emergency-700 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    <span>⚠️ Emergencia activa - Se requiere atención inmediata</span>
                  </p>
                </div>
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default Emergencies