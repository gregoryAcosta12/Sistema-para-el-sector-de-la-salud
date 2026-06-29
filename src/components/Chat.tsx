import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  MessageCircle,
  Send,
  User,
  Users,
  Search,
  Phone,
  Video,
  MoreVertical,
  Paperclip,
  Smile,
  Clock,
  Check,
  CheckCheck,
  Image,
  File,
  Mic,
  Star
} from 'lucide-react'

interface Message {
  id: string
  sender: string
  text: string
  timestamp: string
  type: 'sent' | 'received'
  read?: boolean
}

interface Contact {
  id: string
  name: string
  role: string
  avatar: string
  lastMessage: string
  time: string
  unread: number
  online: boolean
  status: string
}

const Chat: React.FC = () => {
  const [selectedContact, setSelectedContact] = useState<string>('C001')
  const [message, setMessage] = useState('')
  
  const contacts: Contact[] = [
    {
      id: 'C001',
      name: 'Dra. Elena Rodríguez',
      role: 'Médico Especialista',
      avatar: 'ER',
      lastMessage: 'Necesito los resultados del laboratorio',
      time: '10:30',
      unread: 3,
      online: true,
      status: 'En línea'
    },
    {
      id: 'C002',
      name: 'Dr. Carlos Méndez',
      role: 'Cardiólogo',
      avatar: 'CM',
      lastMessage: 'He revisado los signos vitales',
      time: '09:45',
      unread: 0,
      online: false,
      status: 'Ausente'
    },
    {
      id: 'C003',
      name: 'Laura Martínez',
      role: 'Enfermera Jefe',
      avatar: 'LM',
      lastMessage: 'Paciente estable en este momento',
      time: 'Ayer',
      unread: 1,
      online: true,
      status: 'Ocupada'
    },
    {
      id: 'C004',
      name: 'María Pérez',
      role: 'Enfermera',
      avatar: 'MP',
      lastMessage: 'Listo, medicación administrada',
      time: 'Ayer',
      unread: 0,
      online: false,
      status: 'Descanso'
    },
  ]

  const messages: Record<string, Message[]> = {
    'C001': [
      {
        id: 'M001',
        sender: 'Dra. Elena Rodríguez',
        text: 'Buenos días, necesito los resultados del laboratorio para el paciente de la habitación 201',
        timestamp: '10:30',
        type: 'received',
        read: true
      },
      {
        id: 'M002',
        sender: 'Laura Martínez',
        text: 'Hola doctora, los resultados ya están listos. Se los envío ahora mismo',
        timestamp: '10:32',
        type: 'sent',
        read: true
      },
      {
        id: 'M003',
        sender: 'Dra. Elena Rodríguez',
        text: 'Perfecto, gracias. Los valores de glucosa están elevados, vamos a ajustar la dosis de insulina',
        timestamp: '10:33',
        type: 'received',
        read: true
      },
      {
        id: 'M004',
        sender: 'Laura Martínez',
        text: 'Entendido, procedo a ajustar la medicación según lo indicado',
        timestamp: '10:35',
        type: 'sent',
        read: true
      },
      {
        id: 'M005',
        sender: 'Dra. Elena Rodríguez',
        text: 'Excelente, manténgame informada de la evolución del paciente',
        timestamp: '10:36',
        type: 'received',
        read: false
      },
    ],
    'C002': [
      {
        id: 'M006',
        sender: 'Dr. Carlos Méndez',
        text: 'He revisado los signos vitales del paciente de la UCI-3, todo estable',
        timestamp: '09:45',
        type: 'received',
        read: true
      },
      {
        id: 'M007',
        sender: 'Laura Martínez',
        text: 'Gracias doctor, continuaremos monitoreando de cerca',
        timestamp: '09:47',
        type: 'sent',
        read: true
      },
    ],
    'C003': [
      {
        id: 'M008',
        sender: 'Laura Martínez',
        text: 'Paciente estable en este momento, signos vitales dentro de los parámetros normales',
        timestamp: 'Ayer',
        type: 'sent',
        read: true
      },
      {
        id: 'M009',
        sender: 'Laura Martínez',
        text: 'Alerta: El paciente de la habitación 305 presenta fiebre',
        timestamp: 'Ayer',
        type: 'received',
        read: false
      },
    ],
  }

  const currentMessages = messages[selectedContact] || []
  const currentContact = contacts.find(c => c.id === selectedContact)

  const handleSendMessage = () => {
    if (message.trim()) {
      // Simular envío de mensaje
      const newMessage: Message = {
        id: `M${Date.now()}`,
        sender: 'Laura Martínez',
        text: message,
        timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
        type: 'sent',
        read: true
      }
      // Aquí se agregaría la lógica para enviar el mensaje
      setMessage('')
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-primary-800">Chat Interno</h2>
          <p className="text-sm text-primary-500">Comunicación con el equipo médico</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-white/80 border border-primary-200 rounded-lg text-sm text-primary-600 hover:bg-primary-50 transition-colors flex items-center gap-2">
            <Users className="w-4 h-4" />
            Nuevo Grupo
          </button>
        </div>
      </div>

      {/* Chat Container */}
      <div className="bg-white/80 backdrop-blur-sm border border-primary-100 rounded-xl overflow-hidden h-[600px] flex">
        {/* Contacts Sidebar */}
        <div className="w-80 border-r border-primary-100 flex flex-col">
          <div className="p-4 border-b border-primary-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-400" />
              <input
                type="text"
                placeholder="Buscar contacto..."
                className="w-full bg-primary-50 border border-primary-200 rounded-lg pl-10 pr-4 py-2 text-sm text-primary-700 placeholder-primary-400 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-200"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {contacts.map((contact) => (
              <motion.div
                key={contact.id}
                whileHover={{ backgroundColor: '#f0fdf4' }}
                className={`p-4 cursor-pointer transition-all duration-200 ${
                  selectedContact === contact.id ? 'bg-primary-50 border-r-4 border-primary-500' : ''
                }`}
                onClick={() => setSelectedContact(contact.id)}
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary-400 to-secondary-500 flex items-center justify-center text-white font-bold text-lg">
                      {contact.avatar}
                    </div>
                    {contact.online && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-success-500 rounded-full border-2 border-white" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-primary-800 truncate">{contact.name}</p>
                      <span className="text-xs text-primary-400">{contact.time}</span>
                    </div>
                    <p className="text-xs text-primary-500 truncate">{contact.role}</p>
                    <p className="text-xs text-primary-500 truncate">{contact.lastMessage}</p>
                  </div>
                  {contact.unread > 0 && (
                    <span className="w-5 h-5 bg-primary-500 text-white text-xs rounded-full flex items-center justify-center">
                      {contact.unread}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          {currentContact && (
            <div className="p-4 border-b border-primary-100 flex items-center justify-between bg-primary-50/50">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-400 to-secondary-500 flex items-center justify-center text-white font-bold">
                    {currentContact.avatar}
                  </div>
                  {currentContact.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-success-500 rounded-full border-2 border-white" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold text-primary-800">{currentContact.name}</p>
                  <p className="text-xs text-primary-500">{currentContact.status}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg hover:bg-primary-100 transition-colors">
                  <Phone className="w-4 h-4 text-primary-500" />
                </button>
                <button className="p-2 rounded-lg hover:bg-primary-100 transition-colors">
                  <Video className="w-4 h-4 text-primary-500" />
                </button>
                <button className="p-2 rounded-lg hover:bg-primary-100 transition-colors">
                  <Star className="w-4 h-4 text-primary-500" />
                </button>
                <button className="p-2 rounded-lg hover:bg-primary-100 transition-colors">
                  <MoreVertical className="w-4 h-4 text-primary-500" />
                </button>
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {currentMessages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${message.type === 'sent' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[70%] ${message.type === 'sent' ? 'order-2' : 'order-1'}`}>
                  <div className={`rounded-2xl px-4 py-2 ${
                    message.type === 'sent' 
                      ? 'bg-primary-500 text-white' 
                      : 'bg-primary-50 text-primary-800'
                  }`}>
                    <p className="text-sm">{message.text}</p>
                  </div>
                  <div className={`flex items-center gap-1 mt-1 ${message.type === 'sent' ? 'justify-end' : 'justify-start'}`}>
                    <span className="text-xs text-primary-400">{message.timestamp}</span>
                    {message.type === 'sent' && (
                      message.read ? (
                        <CheckCheck className="w-3 h-3 text-primary-400" />
                      ) : (
                        <Check className="w-3 h-3 text-primary-400" />
                      )
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-primary-100 bg-primary-50/50">
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-lg hover:bg-primary-100 transition-colors">
                <Paperclip className="w-5 h-5 text-primary-400" />
              </button>
              <button className="p-2 rounded-lg hover:bg-primary-100 transition-colors">
                <Image className="w-5 h-5 text-primary-400" />
              </button>
              <button className="p-2 rounded-lg hover:bg-primary-100 transition-colors">
                <File className="w-5 h-5 text-primary-400" />
              </button>
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Escribe un mensaje..."
                className="flex-1 bg-white border border-primary-200 rounded-lg px-4 py-2 text-sm text-primary-700 placeholder-primary-400 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-200"
              />
              <button className="p-2 rounded-lg hover:bg-primary-100 transition-colors">
                <Smile className="w-5 h-5 text-primary-400" />
              </button>
              <button className="p-2 rounded-lg hover:bg-primary-100 transition-colors">
                <Mic className="w-5 h-5 text-primary-400" />
              </button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSendMessage}
                className="p-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
              >
                <Send className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Chat