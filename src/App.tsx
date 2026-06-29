import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  LayoutDashboard,
  Users,
  AlertTriangle,
  Ticket,
  FileText,
  MessageCircle,
  UserPlus,
  Calendar,
  Bell,
  Search,
  User,
  LogOut,
  Heart,
  Stethoscope,
  Ambulance
} from 'lucide-react'
import Dashboard from './components/Dashboard'
import Patients from './components/Patients'
import Emergencies from './components/Emergencies'
import Tickets from './components/Tickets'
import Records from './components/Records'
import Chat from './components/Chat'
import Staff from './components/Staff'
import Schedule from './components/Schedule'
import Notifications from './components/Notifications'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'patients', label: 'Pacientes', icon: Users },
    { id: 'emergencies', label: 'Emergencias', icon: AlertTriangle },
    { id: 'tickets', label: 'Tickets', icon: Ticket },
    { id: 'records', label: 'Registros', icon: FileText },
    { id: 'chat', label: 'Chat', icon: MessageCircle },
    { id: 'staff', label: 'Personal', icon: UserPlus },
    { id: 'schedule', label: 'Agenda', icon: Calendar },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-secondary-50 to-primary-50">
      {/* Header */}
      <header className="border-b border-primary-200/50 bg-white/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-600 flex items-center justify-center shadow-lg shadow-primary-500/20">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-primary-700">
                    HelpDesk Salud
                  </h1>
                  <p className="text-xs text-primary-500">Sistema de Enfermería</p>
                </div>
              </div>

              <nav className="hidden lg:flex items-center gap-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon
                  return (
                    <motion.button
                      key={tab.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2
                        ${activeTab === tab.id 
                          ? 'bg-primary-500/10 text-primary-700 border border-primary-200' 
                          : 'text-primary-600 hover:text-primary-700 hover:bg-primary-50'
                        }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                    </motion.button>
                  )
                })}
              </nav>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-400" />
                <input
                  type="text"
                  placeholder="Buscar paciente..."
                  className="bg-primary-50/50 border border-primary-200 rounded-lg pl-10 pr-4 py-2 text-sm text-primary-700 placeholder-primary-400 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-200 w-48"
                />
              </div>

              <Notifications />

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-lg bg-primary-50 border border-primary-200 hover:bg-primary-100 transition-colors"
              >
                <User className="w-5 h-5 text-primary-600" />
              </motion.button>

              <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg bg-success-50 border border-success-200">
                <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-success-600">Conectado</span>
              </div>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="lg:hidden flex gap-1 mt-3 overflow-x-auto pb-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 flex items-center gap-1 whitespace-nowrap
                    ${activeTab === tab.id 
                      ? 'bg-primary-500/10 text-primary-700 border border-primary-200' 
                      : 'text-primary-600 hover:text-primary-700 hover:bg-primary-50'
                    }`}
                >
                  <Icon className="w-3 h-3" />
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'dashboard' && <Dashboard />}
            {activeTab === 'patients' && <Patients />}
            {activeTab === 'emergencies' && <Emergencies />}
            {activeTab === 'tickets' && <Tickets />}
            {activeTab === 'records' && <Records />}
            {activeTab === 'chat' && <Chat />}
            {activeTab === 'staff' && <Staff />}
            {activeTab === 'schedule' && <Schedule />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}

export default App