import { Order, OrderStatus } from "../interfaces/order.interfaces";

const token = () => localStorage.getItem('token');

// Crear Pedido
export const createOrder = async (order: Order): Promise<Order> => {
    const response = await fetch('/api/pedidos', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token()}`
        },
        body: JSON.stringify(order)
    });

    if (!response.ok) {
        const msg = await response.text();
        throw new Error(msg || 'Error al crear el pedido');
    }
    return await response.json();
};

// Ver Mis Pedidos (Cliente/Admin)
export const getMyOrders = async (): Promise<Order[]> => {
    const response = await fetch('/api/pedidos/mis-pedidos', {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${token()}` }
    });
    if (!response.ok) throw new Error('Error al obtener mis pedidos');
    return await response.json();
};

// Ver Todos (Admin/Despachador)
export const getAllOrders = async (): Promise<Order[]> => {
    const response = await fetch('/api/pedidos/todos', {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${token()}` }
    });
    if (!response.ok) throw new Error('Error al obtener todos los pedidos');
    return await response.json();
};

// Actualizar Estado
export const updateOrderStatus = async (id: string, status: OrderStatus): Promise<Order> => {
    const response = await fetch(`/api/pedidos/${id}/estado?status=${status}`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token()}` }
    });
    if (!response.ok) throw new Error('Error al actualizar estado');
    return await response.json();
};