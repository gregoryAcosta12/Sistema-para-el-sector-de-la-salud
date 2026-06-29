import React from 'react'
import { motion } from 'framer-motion'
import { 
  Heart,
  Users,
  AlertTriangle,
  Calendar,
  FileText,
  MessageCircle,
  Pill,
  Activity,
  Plus,
  Search,
  Settings
} from 'lucide-react'

const QuickActions: React.FC = () => {
  const actions = [
    { icon: Heart, label: 'Nuevo Paciente', color: 'from-primary-500 to-primary-600', description: 'Registrar ingreso' },
    { icon: AlertTriangle, label: 'Emergencia', color: 'from-emergency-500 to-emergency-600', description: 'Código rojo' },
    { icon: Calendar, label: 'Cita', color: 'from-info-500 to-info-600', description: 'Programar cita' },
    { icon: Users, label: 'Personal', color: 'from-secondary-500 to-secondary-600', description: 'Gestionar equipo' },
    { icon: FileText, label: 'Registro', color: 'from-warning-500 to-warning-600', description: 'Nuevo registro' },
    { icon: MessageCircle, label: 'Chat', color: 'from-primary-400 to-primary-600', description: 'Mensaje rápido' },
    { icon: Pill, label: 'Medicamentos', color: 'from-success-500 to-success-600', description: 'Administrar medicación' },
    { icon: Activity, label: 'Signos Vitales', color: 'from-info-400 to-info-600', description: 'Registrar signos' },
  ]

  return (
    <motion.div 
      className="grid grid-cols-2 sm:grid-cols-4 gap-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      {actions.map((action, index) => {
        const Icon = action.icon
        return (
          <motion.button
            key={index}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/80 border border-primary-100 hover:shadow-xl transition-all duration-300 group"
          >
            <div className={`p-3 rounded-xl bg-gradient-to-r ${action.color} shadow-lg opacity-80 group-hover:opacity-100 transition-opacity`}>
              <Icon className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-medium text-primary-700 group-hover:text-primary-800 transition-colors">
              {action.label}
            </span>
            <span className="text-xs text-primary-400">{action.description}</span>
          </motion.button>
        )
      })}
    </motion.div>
  )
}

export default QuickActions