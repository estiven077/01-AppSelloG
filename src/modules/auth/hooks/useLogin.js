// HOOK de la pantalla de Login.
// Maneja el formulario, la validación, el estado de carga/error y la navegación.
// La vista (LoginScreen) solo muestra lo que este hook le entrega.

import { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useRouter } from 'expo-router';
import { useAuth } from '../context/AuthContext';

const validationSchema = Yup.object().shape({
  email: Yup.string()
    .email('Correo electrónico inválido')
    .required('El correo electrónico es obligatorio'),

  password: Yup.string()
    .min(6, 'La contraseña debe tener mínimo 6 caracteres')
    .required('La contraseña es obligatoria'),
});

export function useLogin() {
  const router = useRouter();
  const { login } = useAuth();
  const [error, setError] = useState(null);

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
      remember: false,
    },
    validationSchema,

    onSubmit: async (values, { setSubmitting }) => {
      try {
        setError(null);

        await login(values.email, values.password);

        router.replace('/(tabs)/Home');

      } catch (e) {
        setError(e.message || 'No se pudo iniciar sesión');
      } finally {
        setSubmitting(false);
      }
    },
  });

  const toggleRemember = () =>
    formik.setFieldValue('remember', !formik.values.remember);

  const irARegistro = () => router.push('/register');

  return {
    formik,
    error,
    toggleRemember,
    irARegistro,
  };
}
