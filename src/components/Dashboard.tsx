import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Users, 
  Heart, 
  AlertTriangle, 
  ClipboardCheck,
  Bed,
  Clock,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Calendar,
  Stethoscope,
  Ambulance,
  Pill,
  Thermometer,
  Droplet,
  Brain,
  Eye,
  MoreVertical
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'
import { patients, emergencies, staff } from '../data/mockData'

const Dashboard: React.FC = () => {
  const [timeRange, setTimeRange] = useState('today')

  // Datos de ejemplo para gráficos
  const patientAdmissions = [
    { name: 'Lun', ingresos: 12, altas: 8 },
    { name: 'Mar', ingresos: 15, altas: 10 },
    { name: 'Mié', ingresos: 8, altas: 12 },
    { name: 'Jue', ingresos: 20, altas: 15 },
    { name: 'Vie', ingresos: 18, altas: 14 },
    { name: 'Sáb', ingresos: 10, altas: 9 },
    { name: 'Dom', ingresos: 7, altas: 11 },
  ]

  const emergencyDistribution = [
    { name: 'Urgencias', value: 45, color: '#ef4444' },
    { name: 'Consultas', value: 30, color: '#f59e0b' },
    { name: 'Procedimientos', value: 15, color: '#3b82f6' },
    { name: 'Seguimiento', value: 10, color: '#10b981' },
  ]

  const bedOccupancy = [
    { name: 'UCI', ocupacion: 85 },
    { name: 'Urgencias', ocupacion: 92 },
    { name: 'Cirugía', ocupacion: 70 },
    { name: 'Maternidad', ocupacion: 65 },
    { name: 'General', ocupacion: 78 },
  ]

  const stats = [
    { 
      title: 'Pacientes Activos', 
      value: patients.filter(p => p.status !== 'Dado de alta').length,
      change: '+8.5%', 
      trend: 'up',
      icon: Users,
      color: 'primary',
      description: 'vs día anterior'
    },
    { 
      title: 'Emergencias Activas', 
      value: emergencies.filter(e => e.status === 'Activa').length,
      change: '-2.3%', 
      trend: 'down',
      icon: AlertTriangle,
      color: 'emergency',
      description: 'vs día anterior'
    },
    { 
      title: 'Ocupación de Camas', 
      value: '78%',
      change: '+3.2%', 
      trend: 'up',
      icon: Bed,
      color: 'info',
      description: 'capacidad total'
    },
    { 
      title: 'Personal Disponible', 
      value: staff.filter(s => s.status === 'Disponible').length,
      change: '+2', 
      trend: 'up',
      icon: ClipboardCheck,
      color: 'success',
      description: 'turno actual'
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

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

  const recentPatients = patients.slice(0, 5)

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon
          const colorClasses = {
            primary: 'bg-primary-500/20 text-primary-600 border-primary-200',
            emergency: 'bg-emergency-500/20 text-emergency-600 border-emergency-200',
            info: 'bg-info-500/20 text-info-600 border-info-200',
            success: 'bg-success-500/20 text-success-600 border-success-200',
          }
          return (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-white/80 backdrop-blur-sm border border-primary-100 rounded-xl p-6 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-sm text-primary-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-primary-800">{stat.value}</p>
                  <div className="flex items-center gap-1">
                    {stat.trend === 'up' ? (
                      <ArrowUpRight className="w-4 h-4 text-success-500" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4 text-emergency-500" />
                    )}
                    <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-success-600' : 'text-emergency-600'}`}>
                      {stat.change}
                    </span>
                    <span className="text-xs text-primary-400">{stat.description}</span>
                  </div>
                </div>
                <div className={`p-3 rounded-xl ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Admissions Chart */}
        <motion.div 
          className="lg:col-span-2 bg-white/80 backdrop-blur-sm border border-primary-100 rounded-xl p-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-primary-800">Ingresos y Altas</h3>
              <p className="text-sm text-primary-500">Últimos 7 días</p>
            </div>
            <div className="flex items-center gap-2">
              {['Hoy', '7D', '30D'].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range.toLowerCase())}
                  className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                    timeRange === range.toLowerCase()
                      ? 'bg-primary-500/10 text-primary-700 border border-primary-200'
                      : 'text-primary-500 hover:bg-primary-50'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={patientAdmissions}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #d1fae5',
                    borderRadius: '8px',
                    color: '#064e3b'
                  }}
                />
                <Bar dataKey="ingresos" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="altas" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Emergency Distribution */}
        <motion.div 
          className="bg-white/80 backdrop-blur-sm border border-primary-100 rounded-xl p-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-primary-800">Distribución de Atención</h3>
              <p className="text-sm text-primary-500">Por tipo</p>
            </div>
            <Activity className="w-5 h-5 text-primary-500" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={emergencyDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {emergencyDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #d1fae5',
                    borderRadius: '8px',
                    color: '#064e3b'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {emergencyDistribution.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-primary-600">{item.name}</span>
                <span className="text-xs text-primary-400 ml-auto">{item.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bed Occupancy and Recent Patients */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bed Occupancy */}
        <motion.div 
          className="bg-white/80 backdrop-blur-sm border border-primary-100 rounded-xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-primary-800">Ocupación de Camas</h3>
              <p className="text-sm text-primary-500">Por área</p>
            </div>
            <Bed className="w-5 h-5 text-primary-500" />
          </div>
          <div className="space-y-4">
            {bedOccupancy.map((area) => (
              <div key={area.name}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-primary-700">{area.name}</span>
                  <span className="text-sm font-medium text-primary-800">{area.ocupacion}%</span>
                </div>
                <div className="w-full h-2 bg-primary-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${area.ocupacion}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className={`h-full rounded-full ${
                      area.ocupacion > 80 ? 'bg-emergency-500' :
                      area.ocupacion > 60 ? 'bg-warning-500' :
                      'bg-success-500'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Patients */}
        <motion.div 
          className="lg:col-span-2 bg-white/80 backdrop-blur-sm border border-primary-100 rounded-xl p-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-primary-800">Pacientes Recientes</h3>
              <p className="text-sm text-primary-500">Últimos ingresos</p>
            </div>
            <button className="text-sm text-primary-600 hover:text-primary-700 transition-colors">
              Ver todos
            </button>
          </div>
          <div className="space-y-3">
            {recentPatients.map((patient, index) => (
              <motion.div
                key={patient.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.01 }}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-primary-50 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-400 to-primary-600 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                    {patient.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-primary-800 truncate">{patient.name}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-primary-500">{patient.room}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs ${getPriorityColor(patient.priority)}`}>
                        {patient.priority}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-xs ${getStatusColor(patient.status)}`}>
                        {patient.status}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-xs text-primary-400">{patient.admissionDate}</span>
                  <button className="p-1 rounded-lg hover:bg-primary-100 transition-colors">
                    <MoreVertical className="w-4 h-4 text-primary-400" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick Stats */}
      <motion.div 
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <div className="bg-white/80 backdrop-blur-sm border border-primary-100 rounded-xl p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emergency-500/10">
            <Ambulance className="w-6 h-6 text-emergency-500" />
          </div>
          <div>
            <p className="text-sm text-primary-500">Emergencias Hoy</p>
            <p className="text-xl font-bold text-primary-800">12</p>
          </div>
        </div>
        <div className="bg-white/80 backdrop-blur-sm border border-primary-100 rounded-xl p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-primary-500/10">
            <Pill className="w-6 h-6 text-primary-500" />
          </div>
          <div>
            <p className="text-sm text-primary-500">Medicamentos</p>
            <p className="text-xl font-bold text-primary-800">245</p>
          </div>
        </div>
        <div className="bg-white/80 backdrop-blur-sm border border-primary-100 rounded-xl p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-info-500/10">
            <Thermometer className="w-6 h-6 text-info-500" />
          </div>
          <div>
            <p className="text-sm text-primary-500">Signos Vitales</p>
            <p className="text-xl font-bold text-primary-800">1,234</p>
          </div>
        </div>
        <div className="bg-white/80 backdrop-blur-sm border border-primary-100 rounded-xl p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-success-500/10">
            <Brain className="w-6 h-6 text-success-500" />
          </div>
          <div>
            <p className="text-sm text-primary-500">Diagnósticos</p>
            <p className="text-xl font-bold text-primary-800">89</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Dashboard