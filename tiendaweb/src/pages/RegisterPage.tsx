// src/RegisterPage.tsx
import { CustomHeader } from '../sharedComponents/index';
import { RegisterForm } from '../authComponents/RegisterForm';

export const RegisterPage = () => {
  return (
    <>
        <CustomHeader title="Registro de Usuario" text="Únete a nuestra tienda" />
        <RegisterForm />
    </>
  )
}