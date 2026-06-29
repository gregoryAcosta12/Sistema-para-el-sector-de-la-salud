import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Bell, 
  Check, 
  X, 
  Clock, 
  AlertCircle,
  CheckCircle,
  Info,
  AlertTriangle,
  MessageCircle,
  User,
  Heart,
  Activity,
  Calendar,
  FileText,
  Users
} from 'lucide-react'

interface Notification {
  id: number
  type: 'success' | 'warning' | 'error' | 'info' | 'message'
  title: string
  message: string
  time: string
  read: boolean
  icon: any
  color: string
}

const Notifications: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: 'success',
      title: 'Paciente estabilizado',
      message: 'El paciente de la UCI-3 ha sido estabilizado exitosamente',
      time: 'Hace 5 minutos',
      read: false,
      icon: Heart,
      color: 'text-success-500 bg-success-500/10'
    },
    {
      id: 2,
      type: 'warning',
      title: 'Signos vitales alterados',
      message: 'Paciente en habitación 201 presenta presión arterial elevada',
      time: 'Hace 15 minutos',
      read: false,
      icon: Activity,
      color: 'text-warning-500 bg-warning-500/10'
    },
    {
      id: 3,
      type: 'error',
      title: 'Emergencia código rojo',
      message: 'Se ha activado el código rojo en la sala de espera',
      time: 'Hace 30 minutos',
      read: false,
      icon: AlertCircle,
      color: 'text-emergency-500 bg-emergency-500/10'
    },
    {
      id: 4,
      type: 'info',
      title: 'Nuevo paciente admitido',
      message: 'Paciente ingresado en la habitación 305 - Cama B',
      time: 'Hace 1 hora',
      read: true,
      icon: User,
      color: 'text-info-500 bg-info-500/10'
    },
    {
      id: 5,
      type: 'message',
      title: 'Nuevo mensaje',
      message: 'Dra. Elena Rodríguez te ha enviado un mensaje',
      time: 'Hace 2 horas',
      read: true,
      icon: MessageCircle,
      color: 'text-primary-500 bg-primary-500/10'
    },
    {
      id: 6,
      type: 'success',
      title: 'Turno completado',
      message: 'Tu turno de enfermería ha sido registrado exitosamente',
      time: 'Hace 3 horas',
      read: true,
      icon: CheckCircle,
      color: 'text-success-500 bg-success-500/10'
    },
    {
      id: 7,
      type: 'warning',
      title: 'Medicamento por vencer',
      message: 'Revisar medicamentos del paciente en habitación 201',
      time: 'Hace 4 horas',
      read: true,
      icon: Calendar,
      color: 'text-warning-500 bg-warning-500/10'
    },
  ])

  const [isOpen, setIsOpen] = useState(false)
  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
  }

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id))
  }

  const getTypeIcon = (type: string) => {
    const icons = {
      success: CheckCircle,
      warning: AlertTriangle,
      error: AlertCircle,
      info: Info,
      message: MessageCircle
    }
    return icons[type as keyof typeof icons] || Info
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-lg bg-white/80 border border-primary-200 hover:bg-primary-50 transition-colors"
      >
        <Bell className="w-5 h-5 text-primary-600" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-emergency-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 mt-2 w-[400px] bg-white border border-primary-200 rounded-xl shadow-2xl shadow-black/10 z-50 max-h-[500px] overflow-hidden"
            >
              <div className="p-4 border-b border-primary-100 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-primary-800">Notificaciones</h3>
                  <p className="text-sm text-primary-500">{unreadCount} no leídas</p>
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="text-sm text-primary-600 hover:text-primary-700 transition-colors"
                  >
                    Marcar todas como leídas
                  </button>
                )}
              </div>

              <div className="overflow-y-auto max-h-[400px]">
                {notifications.map((notification) => {
                  const Icon = notification.icon
                  return (
                    <motion.div
                      key={notification.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`p-4 border-b border-primary-50 hover:bg-primary-50/50 transition-colors ${
                        !notification.read ? 'bg-primary-50/30' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-xl ${notification.color} flex-shrink-0`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <p className="text-sm font-medium text-primary-800 truncate">
                              {notification.title}
                            </p>
                            <div className="flex items-center gap-2 ml-2 flex-shrink-0">
                              {!notification.read && (
                                <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
                              )}
                              <button
                                onClick={() => deleteNotification(notification.id)}
                                className="text-primary-300 hover:text-primary-500 transition-colors"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                          <p className="text-sm text-primary-600 mt-1">{notification.message}</p>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-2">
                              <Clock className="w-3 h-3 text-primary-400" />
                              <span className="text-xs text-primary-400">{notification.time}</span>
                            </div>
                            {!notification.read && (
                              <button
                                onClick={() => markAsRead(notification.id)}
                                className="text-xs text-primary-600 hover:text-primary-700 transition-colors"
                              >
                                Marcar como leída
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>

              {notifications.length === 0 && (
                <div className="py-8 text-center text-primary-400">
                  <Bell className="w-12 h-12 mx-auto mb-2 opacity-20" />
                  <p>No hay notificaciones</p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Notifications