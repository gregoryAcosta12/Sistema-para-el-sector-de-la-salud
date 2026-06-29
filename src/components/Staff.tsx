import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Users,
  UserPlus,
  Search,
  Filter,
  Mail,
  Phone,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  MoreVertical,
  Star,
  Shield,
  Activity,
  Plus,
  Download,
  Edit,
  Trash2
} from 'lucide-react'
import { staff } from '../data/mockData'

const Staff: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterRole, setFilterRole] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredStaff = staff.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          member.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          member.department.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = filterRole === 'all' || member.role === filterRole
    const matchesStatus = filterStatus === 'all' || member.status === filterStatus
    return matchesSearch && matchesRole && matchesStatus
  })

  const getRoleColor = (role: string) => {
    const colors = {
      'Enfermera': 'bg-primary-500/20 text-primary-700 border-primary-200',
      'Médico': 'bg-info-500/20 text-info-700 border-info-200',
      'Especialista': 'bg-secondary-500/20 text-secondary-700 border-secondary-200',
      'Administrativo': 'bg-warning-500/20 text-warning-700 border-warning-200'
    }
    return colors[role as keyof typeof colors] || colors['Enfermera']
  }

  const getStatusColor = (status: string) => {
    const colors = {
      'Disponible': 'bg-success-500/20 text-success-700 border-success-200',
      'Ocupado': 'bg-warning-500/20 text-warning-700 border-warning-200',
      'Descanso': 'bg-primary-500/20 text-primary-700 border-primary-200'
    }
    return colors[status as keyof typeof colors] || colors['Disponible']
  }

  const getStatusIcon = (status: string) => {
    const icons = {
      'Disponible': CheckCircle,
      'Ocupado': Clock,
      'Descanso': Activity
    }
    return icons[status as keyof typeof icons] || CheckCircle
  }

  const getShiftColor = (shift: string) => {
    const colors = {
      'Mañana': 'bg-primary-500/20 text-primary-700 border-primary-200',
      'Tarde': 'bg-warning-500/20 text-warning-700 border-warning-200',
      'Noche': 'bg-primary-900/20 text-primary-800 border-primary-300'
    }
    return colors[shift as keyof typeof colors] || colors['Mañana']
  }

  const stats = [
    { label: 'Total Personal', value: staff.length, icon: Users, color: 'primary' },
    { label: 'Disponibles', value: staff.filter(s => s.status === 'Disponible').length, icon: CheckCircle, color: 'success' },
    { label: 'Ocupados', value: staff.filter(s => s.status === 'Ocupado').length, icon: Clock, color: 'warning' },
    { label: 'En Descanso', value: staff.filter(s => s.status === 'Descanso').length, icon: Activity, color: 'info' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-primary-800">Personal Médico</h2>
          <p className="text-sm text-primary-500">Gestión de enfermeras y personal médico</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 py-2 bg-gradient-to-r from-primary-500 to-secondary-600 rounded-lg text-sm font-medium text-white flex items-center gap-2 shadow-lg shadow-primary-500/20"
        >
          <UserPlus className="w-4 h-4" />
          Agregar Personal
        </motion.button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          const colorClasses = {
            primary: 'bg-primary-500/10 text-primary-600 border-primary-200',
            success: 'bg-success-500/10 text-success-600 border-success-200',
            warning: 'bg-warning-500/10 text-warning-600 border-warning-200',
            info: 'bg-info-500/10 text-info-600 border-info-200',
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
              placeholder="Buscar personal..."
            />
          </div>
          
          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="bg-white/80 border border-primary-200 rounded-lg px-4 py-2 text-sm text-primary-700 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-200"
          >
            <option value="all">Todos los roles</option>
            <option value="Enfermera">Enfermera</option>
            <option value="Médico">Médico</option>
            <option value="Especialista">Especialista</option>
            <option value="Administrativo">Administrativo</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-white/80 border border-primary-200 rounded-lg px-4 py-2 text-sm text-primary-700 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-200"
          >
            <option value="all">Todos los estados</option>
            <option value="Disponible">Disponible</option>
            <option value="Ocupado">Ocupado</option>
            <option value="Descanso">Descanso</option>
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

      {/* Staff Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredStaff.map((member, index) => {
          const StatusIcon = getStatusIcon(member.status)
          return (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="bg-white/80 backdrop-blur-sm border border-primary-100 rounded-xl p-6 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-r from-primary-400 to-secondary-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary-500/20">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-primary-800">{member.name}</h3>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getRoleColor(member.role)}`}>
                        {member.role}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getShiftColor(member.shift)}`}>
                        {member.shift}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button className="p-1 rounded-lg hover:bg-primary-50 transition-colors">
                    <Edit className="w-4 h-4 text-primary-400" />
                  </button>
                  <button className="p-1 rounded-lg hover:bg-primary-50 transition-colors">
                    <MoreVertical className="w-4 h-4 text-primary-400" />
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-primary-400" />
                  <span className="text-primary-600">{member.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-primary-400" />
                  <span className="text-primary-600">{member.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Activity className="w-4 h-4 text-primary-400" />
                  <span className="text-primary-600">{member.department}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Shield className="w-4 h-4 text-primary-400" />
                  <span className="text-primary-600">Especialización: {member.specialization}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-primary-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(member.status)} flex items-center gap-1`}>
                      <StatusIcon className="w-3 h-3" />
                      {member.status}
                    </span>
                    {member.role === 'Enfermera' && (
                      <Star className="w-4 h-4 text-warning-500" />
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="px-3 py-1 bg-primary-500/10 text-primary-600 rounded-lg text-sm hover:bg-primary-100 transition-colors">
                      Contactar
                    </button>
                    <button className="p-1 rounded-lg hover:bg-primary-50 transition-colors">
                      <Trash2 className="w-4 h-4 text-primary-400" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Status indicator */}
              {member.status === 'Disponible' && (
                <div className="mt-2 p-2 bg-success-500/10 border border-success-200 rounded-lg">
                  <p className="text-xs text-success-700 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" />
                    <span>✅ Disponible para atender pacientes</span>
                  </p>
                </div>
              )}
              {member.status === 'Ocupado' && (
                <div className="mt-2 p-2 bg-warning-500/10 border border-warning-200 rounded-lg">
                  <p className="text-xs text-warning-700 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>⏰ Atendiendo un paciente</span>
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

export default Staff