// src/LoginPage.tsx
import { CustomHeader } from '../sharedComponents/index';
import { LoginForm } from '../authComponents/LoginForm';

export const LoginPage = () => {
  return (
    <>
        <CustomHeader title="Bienvenido a la Tienda" text="Por favor inicia sesión para continuar" />
        <LoginForm />
    </>
  )
}