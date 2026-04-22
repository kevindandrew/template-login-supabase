import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import ProductList, { MOCK_PRODUCTOS } from "../components/ProductList";
import AdminActions from "../components/AdminActions";
// import { supabase } from '../lib/supabase'

export default function Dashboard() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarProductos();
  }, []);

  async function cargarProductos() {
    setLoading(true);
    try {
      // --- SUPABASE: descomentar cuando tengas el cliente ---
      // const { data, error } = await supabase.from('productos').select('*')
      // if (error) throw error
      // setProductos(data)

      // Mock temporal:
      setProductos(MOCK_PRODUCTOS);
    } catch (error) {
      alert(`Error al cargar productos: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }

  function handleProductoCreado(nuevoProducto) {
    setProductos((prev) => [nuevoProducto, ...prev]);
  }

  async function handleEliminar(id) {
    try {
      // --- SUPABASE: descomentar cuando tengas el cliente ---
      // const { error } = await supabase.from('productos').delete().eq('id', id)
      // if (error) throw error  // RLS lanzará error aquí si no tiene permiso
      // Mock temporal:
      setProductos((prev) => prev.filter((p) => p.id !== id));
    } catch (error) {
      alert(`Error al eliminar: ${error.message}`);
    }
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Panel admin — se oculta solo si no es admin (ver AdminActions) */}
        <AdminActions onProductoCreado={handleProductoCreado} />

        {/* Lista de productos */}
        <div>
          <h2 className="text-white font-semibold text-xl mb-5">Productos</h2>

          {loading ? (
            <div className="text-center py-16 text-gray-500">Cargando...</div>
          ) : (
            <ProductList productos={productos} onDelete={handleEliminar} />
          )}
        </div>
      </main>
    </div>
  );
}
