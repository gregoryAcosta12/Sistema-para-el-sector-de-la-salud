import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Ticket,
  Plus,
  Search,
  Filter,
  Clock,
  CheckCircle,
  AlertCircle,
  MoreVertical,
  MessageCircle,
  User,
  Calendar,
  Tag,
  ArrowUpRight,
  ArrowDownRight,
  Users,
  Activity
} from 'lucide-react'
import { tickets } from '../data/mockData'

const Tickets: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterPriority, setFilterPriority] = useState('all')

  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch = ticket.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          ticket.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || ticket.status === filterStatus
    const matchesPriority = filterPriority === 'all' || ticket.priority === filterPriority
    return matchesSearch && matchesStatus && matchesPriority
  })

  const getStatusColor = (status: string) => {
    const colors = {
      'Abierto': 'bg-emergency-500/20 text-emergency-700 border-emergency-200',
      'En proceso': 'bg-warning-500/20 text-warning-700 border-warning-200',
      'Pendiente': 'bg-info-500/20 text-info-700 border-info-200',
      'Resuelto': 'bg-success-500/20 text-success-700 border-success-200'
    }
    return colors[status as keyof typeof colors] || colors['Abierto']
  }

  const getPriorityColor = (priority: string) => {
    const colors = {
      'Alta': 'bg-emergency-500/20 text-emergency-700 border-emergency-200',
      'Media': 'bg-warning-500/20 text-warning-700 border-warning-200',
      'Baja': 'bg-success-500/20 text-success-700 border-success-200'
    }
    return colors[priority as keyof typeof colors] || colors['Baja']
  }

  const getStatusIcon = (status: string) => {
    const icons = {
      'Abierto': AlertCircle,
      'En proceso': Clock,
      'Pendiente': Clock,
      'Resuelto': CheckCircle
    }
    return icons[status as keyof typeof icons] || AlertCircle
  }

  const stats = [
    { label: 'Total Tickets', value: tickets.length, icon: Ticket, color: 'primary' },
    { label: 'Abiertos', value: tickets.filter(t => t.status === 'Abierto').length, icon: AlertCircle, color: 'emergency' },
    { label: 'En Proceso', value: tickets.filter(t => t.status === 'En proceso').length, icon: Clock, color: 'warning' },
    { label: 'Resueltos', value: tickets.filter(t => t.status === 'Resuelto').length, icon: CheckCircle, color: 'success' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-primary-800">Tickets de Atención</h2>
          <p className="text-sm text-primary-500">Gestión de tickets y seguimiento de pacientes</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 py-2 bg-gradient-to-r from-primary-500 to-secondary-600 rounded-lg text-sm font-medium text-white flex items-center gap-2 shadow-lg shadow-primary-500/20"
        >
          <Plus className="w-4 h-4" />
          Nuevo Ticket
        </motion.button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          const colorClasses = {
            primary: 'bg-primary-500/10 text-primary-600 border-primary-200',
            emergency: 'bg-emergency-500/10 text-emergency-600 border-emergency-200',
            warning: 'bg-warning-500/10 text-warning-600 border-warning-200',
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
              placeholder="Buscar ticket..."
            />
          </div>
          
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-white/80 border border-primary-200 rounded-lg px-4 py-2 text-sm text-primary-700 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-200"
          >
            <option value="all">Todos los estados</option>
            <option value="Abierto">Abierto</option>
            <option value="En proceso">En proceso</option>
            <option value="Pendiente">Pendiente</option>
            <option value="Resuelto">Resuelto</option>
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
            <Activity className="w-4 h-4 text-primary-600" />
          </button>
        </div>
      </div>

      {/* Tickets List */}
      <div className="space-y-4">
        {filteredTickets.map((ticket, index) => {
          const StatusIcon = getStatusIcon(ticket.status)
          return (
            <motion.div
              key={ticket.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.01 }}
              className="bg-white/80 backdrop-blur-sm border border-primary-100 rounded-xl p-6 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="p-3 rounded-xl bg-primary-500/10">
                    <Ticket className="w-5 h-5 text-primary-500" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-primary-800">{ticket.patientName}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(ticket.priority)}`}>
                        {ticket.priority}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(ticket.status)} flex items-center gap-1`}>
                        <StatusIcon className="w-3 h-3" />
                        {ticket.status}
                      </span>
                    </div>
                    <p className="text-sm text-primary-600 mt-1">{ticket.description}</p>
                    <div className="flex flex-wrap items-center gap-3 mt-2">
                      <div className="flex items-center gap-1 text-xs text-primary-500">
                        <Tag className="w-3 h-3" />
                        <span>{ticket.type}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-primary-500">
                        <User className="w-3 h-3" />
                        <span>Asignado a: {ticket.assignedTo}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-primary-500">
                        <Calendar className="w-3 h-3" />
                        <span>Creado: {ticket.createdAt}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {ticket.comments.length > 0 && (
                    <div className="flex items-center gap-1 text-sm text-primary-500">
                      <MessageCircle className="w-4 h-4" />
                      <span>{ticket.comments.length}</span>
                    </div>
                  )}
                  <button className="px-3 py-1 bg-primary-500/10 text-primary-600 rounded-lg text-sm hover:bg-primary-100 transition-colors">
                    Ver
                  </button>
                  <button className="p-1 rounded-lg hover:bg-primary-50 transition-colors">
                    <MoreVertical className="w-4 h-4 text-primary-400" />
                  </button>
                </div>
              </div>

              {ticket.comments.length > 0 && (
                <div className="mt-4 pt-4 border-t border-primary-100">
                  <p className="text-xs text-primary-500 mb-2">Último comentario:</p>
                  <div className="bg-primary-50 p-3 rounded-lg">
                    <p className="text-sm text-primary-600">{ticket.comments[ticket.comments.length - 1].text}</p>
                    <p className="text-xs text-primary-400 mt-1">
                      {ticket.comments[ticket.comments.length - 1].author} • {ticket.comments[ticket.comments.length - 1].timestamp}
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default Tickets