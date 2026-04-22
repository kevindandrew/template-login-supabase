import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()

  const isAdmin = user?.role === 'administrador'

  return (
    <nav className="bg-gray-900 border-b border-gray-800 px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm font-bold">S</span>
          </div>
          <span className="text-white font-semibold text-lg">SupaStore</span>
        </div>

        {/* User info + logout */}
        <div className="flex items-center gap-4">

          {/* Nombre */}
          <span className="text-gray-300 text-sm hidden sm:block">
            {user?.nombre}
          </span>

          {/* Badge de rol */}
          <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
            isAdmin
              ? 'bg-red-500/20 text-red-400 border border-red-500/30'
              : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
          }`}>
            {isAdmin ? 'Admin' : 'Cliente'}
          </span>

          {/* Logout */}
          <button
            onClick={logout}
            className="text-sm text-gray-400 hover:text-white border border-gray-700 hover:border-gray-500 px-3 py-1.5 rounded-lg transition"
          >
            Salir
          </button>

        </div>
      </div>
    </nav>
  )
}
