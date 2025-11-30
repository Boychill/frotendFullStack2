import { useRoutes, Navigate } from "react-router-dom";
import { LoginPage } from "../pages/LoginPage";
import { RegisterPage } from "../pages/RegisterPage";
import { HomePage } from "../pages/HomePage";
import { CartPage } from "../pages/CartPage";         // <--- Importar
import { InventoryPage } from "../pages/InventoryPage"; // <--- Importar
import { ProductFormPage } from "../pages/ProductFormPage"; // <--- Importar
import { OrdersPage } from "../pages/OrdersPage";
import { ProductDetailsPage } from "../pages/ProductDetailsPage";
import { ProtectedRoute } from "./ProtectedRoute"; // <--- Importar

export const AppRoutes = () => {
    const routes = useRoutes([
        // Rutas Públicas
        { path: '/', element: <HomePage /> },
        { path: '/login', element: <LoginPage /> },
        { path: '/register', element: <RegisterPage /> },
        { path: '/product/:id', element: <ProductDetailsPage /> },
        
        // --- RUTAS CLIENTE (Requieren Login) ---
        {
            element: <ProtectedRoute />, // Solo requiere estar logueado
            children: [
                { path: '/cart', element: <CartPage /> },
                { path: '/orders', element: <OrdersPage /> },
            ]
        },

        // --- RUTAS ADMIN (Requieren Rol ADMIN) ---
        {
            element: <ProtectedRoute allowedRoles={['ADMIN']} />, // Requiere ser ADMIN
            children: [
                { path: '/admin/inventory', element: <InventoryPage /> },
                { path: '/admin/product-form', element: <ProductFormPage /> },
                { path: '/admin/product-form/:id', element: <ProductFormPage /> },
            ]
        },
        
        { path: '*', element: <div>Pagina no encontrada</div> }
    ]);
    return routes;
}
