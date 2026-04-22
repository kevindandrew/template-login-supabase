import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
// import { supabase } from '../lib/supabase'

export default function AdminActions({ onProductoCreado }) {
  const { user } = useAuth()
  const [form, setForm] = useState({ nombre: '', descripcion: '', stock: '' })
  const [loading, setLoading] = useState(false)

  // Guard: no renderizar si no es admin
  if (user?.role !== 'administrador') return null

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleCrear(e) {
    e.preventDefault()
    setLoading(true)
    try {
      // --- SUPABASE: descomentar cuando tengas el cliente ---
      // const { data, error } = await supabase
      //   .from('productos')
      //   .insert([{ ...form, stock: Number(form.stock), creado_por: user.id }])
      //   .select()
      //   .single()
      // if (error) throw error
      // onProductoCreado(data)

      // Mock temporal:
      const nuevoProducto = { id: Date.now(), ...form, stock: Number(form.stock) }
      onProductoCreado(nuevoProducto)
      setForm({ nombre: '', descripcion: '', stock: '' })
    } catch (error) {
      alert(`Error al crear: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
      <h2 className="text-white font-semibold text-lg mb-5 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-red-400 inline-block"></span>
        Panel de Administrador
      </h2>

      <form onSubmit={handleCrear} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            required
            placeholder="Nombre del producto"
            className="bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-lg px-4 py-2.5 focus:outline-none focus:border-indigo-500 transition"
          />
          <input
            name="descripcion"
            value={form.descripcion}
            onChange={handleChange}
            required
            placeholder="Descripción"
            className="bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-lg px-4 py-2.5 focus:outline-none focus:border-indigo-500 transition"
          />
          <input
            name="stock"
            value={form.stock}
            onChange={handleChange}
            required
            type="number"
            min="0"
            placeholder="Stock"
            className="bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-lg px-4 py-2.5 focus:outline-none focus:border-indigo-500 transition"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white font-medium px-6 py-2.5 rounded-lg transition"
        >
          {loading ? 'Creando...' : '+ Agregar producto'}
        </button>
      </form>
    </div>
  )
}
