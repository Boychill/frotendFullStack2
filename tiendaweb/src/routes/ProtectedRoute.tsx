import { Navigate, Outlet } from 'react-router-dom';

interface Props {
    allowedRoles?: string[]; // Roles permitidos (opcional)
}

export const ProtectedRoute = ({ allowedRoles }: Props) => {
    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;

    // 1. Si no está logueado -> Login
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // 2. Si hay roles requeridos y el usuario no tiene uno de ellos -> Home
    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to="/" replace />;
    }

    // 3. Si pasa las validaciones, muestra la ruta hija
    return <Outlet />;
};