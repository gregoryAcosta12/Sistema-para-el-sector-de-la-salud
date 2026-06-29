import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  FileText,
  Search,
  Filter,
  Download,
  Eye,
  Calendar,
  User,
  Stethoscope,
  Pill,
  Thermometer,
  Activity,
  Heart,
  X  ,
  Brain,
  Droplet,
  Plus,
  Clock,
  CheckCircle,
  AlertCircle,
  MoreVertical,
  Printer,
  Share2,
  Trash2,
  Paperclip
} from 'lucide-react'
import { patients } from '../data/mockData'

interface Record {
  id: string
  patientId: string
  patientName: string
  type: 'Consulta' | 'Procedimiento' | 'Laboratorio' | 'Imagen' | 'Nota'
  date: string
  doctor: string
  description: string
  status: 'Completado' | 'Pendiente' | 'En proceso'
  attachments: number
  priority: 'Alta' | 'Media' | 'Baja'
}

const Records: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [selectedRecord, setSelectedRecord] = useState<Record | null>(null)
  const [showDetails, setShowDetails] = useState(false)

  // Generar registros médicos de ejemplo
  const records: Record[] = [
    {
      id: 'R001',
      patientId: 'P001',
      patientName: 'María González',
      type: 'Consulta',
      date: '2024-01-20',
      doctor: 'Dr. Carlos Méndez',
      description: 'Revisión de control de diabetes. Se ajusta dosis de insulina.',
      status: 'Completado',
      attachments: 2,
      priority: 'Alta'
    },
    {
      id: 'R002',
      patientId: 'P002',
      patientName: 'José Ramírez',
      type: 'Laboratorio',
      date: '2024-01-19',
      doctor: 'Dra. Ana Torres',
      description: 'Análisis de sangre completo. Perfil lipídico y glucosa.',
      status: 'Pendiente',
      attachments: 0,
      priority: 'Media'
    },
    {
      id: 'R003',
      patientId: 'P004',
      patientName: 'Pedro Gómez',
      type: 'Procedimiento',
      date: '2024-01-18',
      doctor: 'Dra. Elena Rodríguez',
      description: 'Intubación y soporte ventilatorio. Paciente en UCI.',
      status: 'En proceso',
      attachments: 3,
      priority: 'Alta'
    },
    {
      id: 'R004',
      patientId: 'P003',
      patientName: 'Ana Martínez',
      type: 'Imagen',
      date: '2024-01-17',
      doctor: 'Dr. Roberto Sánchez',
      description: 'Ecografía obstétrica de control. Embarazo de 32 semanas.',
      status: 'Completado',
      attachments: 1,
      priority: 'Media'
    },
    {
      id: 'R005',
      patientId: 'P005',
      patientName: 'Sofía López',
      type: 'Nota',
      date: '2024-01-16',
      doctor: 'Dr. Luis Fernández',
      description: 'Evolución favorable de infección urinaria. Se recomienda alta.',
      status: 'Completado',
      attachments: 0,
      priority: 'Baja'
    },
    {
      id: 'R006',
      patientId: 'P006',
      patientName: 'Miguel Ángel Santos',
      type: 'Procedimiento',
      date: '2024-01-15',
      doctor: 'Dr. Carlos Méndez',
      description: 'Cateterismo cardíaco de emergencia. Stent colocado.',
      status: 'Completado',
      attachments: 4,
      priority: 'Alta'
    },
  ]

  const filteredRecords = records.filter(record => {
    const matchesSearch = record.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          record.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || record.type === filterType
    return matchesSearch && matchesType
  })

  const getTypeColor = (type: string) => {
    const colors = {
      'Consulta': 'bg-info-500/20 text-info-700 border-info-200',
      'Procedimiento': 'bg-primary-500/20 text-primary-700 border-primary-200',
      'Laboratorio': 'bg-warning-500/20 text-warning-700 border-warning-200',
      'Imagen': 'bg-secondary-500/20 text-secondary-700 border-secondary-200',
      'Nota': 'bg-success-500/20 text-success-700 border-success-200'
    }
    return colors[type as keyof typeof colors] || colors['Consulta']
  }

  const getTypeIcon = (type: string) => {
    const icons = {
      'Consulta': Stethoscope,
      'Procedimiento': Activity,
      'Laboratorio': Droplet,
      'Imagen': Brain,
      'Nota': FileText
    }
    return icons[type as keyof typeof icons] || FileText
  }

  const getStatusColor = (status: string) => {
    const colors = {
      'Completado': 'bg-success-500/20 text-success-700 border-success-200',
      'Pendiente': 'bg-warning-500/20 text-warning-700 border-warning-200',
      'En proceso': 'bg-info-500/20 text-info-700 border-info-200'
    }
    return colors[status as keyof typeof colors] || colors['Pendiente']
  }

  const getStatusIcon = (status: string) => {
    const icons = {
      'Completado': CheckCircle,
      'Pendiente': Clock,
      'En proceso': Activity
    }
    return icons[status as keyof typeof icons] || Clock
  }

  const stats = [
    { label: 'Total Registros', value: records.length, icon: FileText, color: 'primary' },
    { label: 'Completados', value: records.filter(r => r.status === 'Completado').length, icon: CheckCircle, color: 'success' },
    { label: 'Pendientes', value: records.filter(r => r.status === 'Pendiente').length, icon: Clock, color: 'warning' },
    { label: 'En Proceso', value: records.filter(r => r.status === 'En proceso').length, icon: Activity, color: 'info' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-primary-800">Registros Médicos</h2>
          <p className="text-sm text-primary-500">Historial clínico y registros de pacientes</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 py-2 bg-gradient-to-r from-primary-500 to-secondary-600 rounded-lg text-sm font-medium text-white flex items-center gap-2 shadow-lg shadow-primary-500/20"
        >
          <Plus className="w-4 h-4" />
          Nuevo Registro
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
              placeholder="Buscar registro..."
            />
          </div>
          
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="bg-white/80 border border-primary-200 rounded-lg px-4 py-2 text-sm text-primary-700 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-200"
          >
            <option value="all">Todos los tipos</option>
            <option value="Consulta">Consulta</option>
            <option value="Procedimiento">Procedimiento</option>
            <option value="Laboratorio">Laboratorio</option>
            <option value="Imagen">Imagen</option>
            <option value="Nota">Nota</option>
          </select>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 bg-white/80 border border-primary-200 rounded-lg hover:bg-primary-50 transition-colors">
            <Filter className="w-4 h-4 text-primary-600" />
          </button>
          <button className="p-2 bg-white/80 border border-primary-200 rounded-lg hover:bg-primary-50 transition-colors">
            <Download className="w-4 h-4 text-primary-600" />
          </button>
          <button className="p-2 bg-white/80 border border-primary-200 rounded-lg hover:bg-primary-50 transition-colors">
            <Printer className="w-4 h-4 text-primary-600" />
          </button>
        </div>
      </div>

      {/* Records Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredRecords.map((record, index) => {
          const TypeIcon = getTypeIcon(record.type)
          const StatusIcon = getStatusIcon(record.status)
          return (
            <motion.div
              key={record.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="bg-white/80 backdrop-blur-sm border border-primary-100 rounded-xl p-6 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-xl ${getTypeColor(record.type)}`}>
                    <TypeIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-primary-800">{record.patientName}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-primary-500">ID: {record.patientId}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getTypeColor(record.type)}`}>
                        {record.type}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button 
                    onClick={() => {
                      setSelectedRecord(record)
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

              <div className="mt-4">
                <p className="text-sm text-primary-600 line-clamp-2">{record.description}</p>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1 text-sm text-primary-500">
                  <Calendar className="w-4 h-4" />
                  <span>{record.date}</span>
                </div>
                <div className="flex items-center gap-1 text-sm text-primary-500">
                  <User className="w-4 h-4" />
                  <span>{record.doctor}</span>
                </div>
                {record.attachments > 0 && (
                  <div className="flex items-center gap-1 text-sm text-primary-500">
                    <Paperclip className="w-4 h-4" />
                    <span>{record.attachments} archivos</span>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-primary-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(record.status)} flex items-center gap-1`}>
                      <StatusIcon className="w-3 h-3" />
                      {record.status}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      record.priority === 'Alta' 
                        ? 'bg-emergency-500/20 text-emergency-700 border-emergency-200'
                        : record.priority === 'Media'
                        ? 'bg-warning-500/20 text-warning-700 border-warning-200'
                        : 'bg-success-500/20 text-success-700 border-success-200'
                    }`}>
                      {record.priority}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-1 rounded-lg hover:bg-primary-50 transition-colors">
                      <Share2 className="w-4 h-4 text-primary-400" />
                    </button>
                    <button className="p-1 rounded-lg hover:bg-primary-50 transition-colors">
                      <Trash2 className="w-4 h-4 text-primary-400" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Record Details Modal */}
      {showDetails && selectedRecord && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-primary-800">Detalles del Registro</h3>
                <p className="text-sm text-primary-500">ID: {selectedRecord.id}</p>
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
                <p className="text-xs text-primary-500">Paciente</p>
                <p className="font-medium text-primary-800">{selectedRecord.patientName}</p>
                <p className="text-xs text-primary-500">ID: {selectedRecord.patientId}</p>
              </div>
              <div className="p-3 bg-primary-50 rounded-lg">
                <p className="text-xs text-primary-500">Tipo</p>
                <p className="font-medium text-primary-800">{selectedRecord.type}</p>
              </div>
              <div className="p-3 bg-primary-50 rounded-lg">
                <p className="text-xs text-primary-500">Fecha</p>
                <p className="font-medium text-primary-800">{selectedRecord.date}</p>
              </div>
              <div className="p-3 bg-primary-50 rounded-lg">
                <p className="text-xs text-primary-500">Médico</p>
                <p className="font-medium text-primary-800">{selectedRecord.doctor}</p>
              </div>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold text-primary-800 mb-2">Descripción</h4>
              <p className="text-primary-600 bg-primary-50 p-3 rounded-lg">{selectedRecord.description}</p>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold text-primary-800 mb-2">Estado</h4>
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedRecord.status)}`}>
                  {selectedRecord.status}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  selectedRecord.priority === 'Alta' 
                    ? 'bg-emergency-500/20 text-emergency-700 border-emergency-200'
                    : selectedRecord.priority === 'Media'
                    ? 'bg-warning-500/20 text-warning-700 border-warning-200'
                    : 'bg-success-500/20 text-success-700 border-success-200'
                }`}>
                  Prioridad {selectedRecord.priority}
                </span>
              </div>
            </div>

            {selectedRecord.attachments > 0 && (
              <div className="mb-4">
                <h4 className="font-semibold text-primary-800 mb-2">Archivos Adjuntos</h4>
                <div className="flex items-center gap-2">
                  <Paperclip className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-primary-600">{selectedRecord.attachments} archivos adjuntos</span>
                </div>
              </div>
            )}

            <div className="flex items-center gap-2">
              <button className="flex-1 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
                Editar Registro
              </button>
              <button className="px-4 py-2 bg-white border border-primary-200 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors">
                Imprimir
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default Records