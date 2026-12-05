import { createContext, useContext, useEffect, useState } from 'react';

import {
  login as iniciarSesion,
  getMe,
  logout as cerrarSesion,
} from '../../../api/auth';

import { useSessionStore } from '../../../store/session';
import { extraerUsuario } from '../models/User';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Comprueba si existe una sesión guardada al iniciar la aplicación.
  useEffect(() => {
    const verificarSesion = async () => {
      try {
        const { token, usuario } =
          await useSessionStore.getState().hydrate();

        if (!token) {
          setUser(null);
          return;
        }

        if (usuario) {
          setUser(extraerUsuario(usuario));
        }

        const respuesta = await getMe();
        const usuarioActual = extraerUsuario(
          respuesta?.usuario ?? respuesta?.user ?? respuesta
        );

        if (usuarioActual) {
          await useSessionStore.getState().setUser(usuarioActual);
          setUser(usuarioActual);
        }
      } catch (error) {
        console.log('Error al verificar la sesión:', error.message);
        await useSessionStore.getState().clearSession({
          notify: false,
        });
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    verificarSesion();
  }, []);

  // Inicia sesión con Laravel.
  const login = async (email, password) => {
    const respuesta = await iniciarSesion({ email, password });

    if (!respuesta?.token) {
      throw new Error('El servidor no devolvió un token de acceso.');
    }

    const usuario = extraerUsuario(
      respuesta.usuario ?? respuesta.user
    );

    await useSessionStore.getState().setSession({
      token: respuesta.token,
      usuario,
    });

    setUser(usuario);
    return usuario;
  };

  // Cierra la sesión.
  const logout = async () => {
    try {
      await cerrarSesion();
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        isLoggedIn: !!user,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth debe utilizarse dentro de AuthProvider');
  }

  return context;
}
