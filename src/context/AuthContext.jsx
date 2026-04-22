import { createContext, useContext, useState } from "react";
import { supabase } from "../lib/supabase"; //estamos trayendo al cliente de supabase q acabamos de crear

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  async function login(email, password) {
    setLoading(true);
    try {
      // --- SUPABASE: descomentar cuando tengas el cliente ---
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;
      console.log(data);
      /* const { data: profile } = await supabase
        .from("profile")
        .select("*")
        .eq("id", data.user.id)
        .single();

      setUser({ ...data.user, nombre: profile.nombre, role: profile.role });
 */
      // Mock temporal para ver el diseño sin Supabase:
      /* setUser({ email, nombre: "Kevin Rodriguez", role: "administrador" }); */
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function logout() {
    // await supabase.auth.signOut()
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
