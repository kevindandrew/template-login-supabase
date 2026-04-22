import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
// import { supabase } from '../lib/supabase'

// Datos mock para ver el diseño sin Supabase
const MOCK_PRODUCTOS = [
  { id: 1, nombre: 'Laptop Pro X', descripcion: 'Intel i9, 32GB RAM, SSD 1TB', stock: 5 },
  { id: 2, nombre: 'Monitor 4K', descripcion: 'IPS 27", 144Hz, HDR', stock: 12 },
  { id: 3, nombre: 'Teclado Mecánico', descripcion: 'Switches Blue, RGB, TKL', stock: 8 },
  { id: 4, nombre: 'Mouse Gaming', descripcion: '25K DPI, inalámbrico, 80hrs batería', stock: 20 },
  { id: 5, nombre: 'Webcam HD', descripcion: '1080p 60fps, micrófono integrado', stock: 3 },
  { id: 6, nombre: 'Audífonos BT', descripcion: 'Noise cancelling, 30hrs', stock: 7 },
]

export default function ProductList({ productos, onDelete }) {
  const { user } = useAuth()
  const isAdmin = user?.role === 'administrador'

  if (productos.length === 0) {
    return (
      <div className="text-center py-16 text-gray-500">
        No hay productos registrados
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {productos.map((producto) => (
        <div
          key={producto.id}
          className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col gap-3 hover:border-gray-600 transition"
        >
          {/* Header tarjeta */}
          <div className="flex items-start justify-between">
            <h3 className="text-white font-semibold text-lg leading-tight">
              {producto.nombre}
            </h3>
            <span className={`text-xs px-2 py-1 rounded-full font-medium shrink-0 ml-2 ${
              producto.stock > 0
                ? 'bg-green-500/20 text-green-400'
                : 'bg-red-500/20 text-red-400'
            }`}>
              {producto.stock > 0 ? `${producto.stock} en stock` : 'Agotado'}
            </span>
          </div>

          {/* Descripción */}
          <p className="text-gray-400 text-sm flex-1">
            {producto.descripcion}
          </p>

          {/* Botón eliminar — solo para admin */}
          {isAdmin && (
            <button
              onClick={() => onDelete(producto.id)}
              className="mt-2 text-sm text-red-400 hover:text-red-300 border border-red-500/30 hover:border-red-400/50 py-1.5 rounded-lg transition"
            >
              Eliminar
            </button>
          )}
        </div>
      ))}
    </div>
  )
}

export { MOCK_PRODUCTOS }
