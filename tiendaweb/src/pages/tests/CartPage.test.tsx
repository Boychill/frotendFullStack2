import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { CartPage } from '../CartPage';
import { BrowserRouter } from 'react-router-dom';
import * as ordersActions from '../../actions/orders.actions';

// Mock del Contexto del Carrito
const mockCartItem = {
    id: '1',
    nombre: 'Celular Test',
    precio: 500,
    quantity: 2,
    stock: 10,
    imageUrl: '',
    categorias: [],
    descripcion: ''
};

vi.mock('../../context/CartContext', () => ({
    useCart: () => ({
        cart: [mockCartItem],
        removeFromCart: vi.fn(),
        updateQuantity: vi.fn(),
        clearCart: vi.fn(),
        total: 1000
    })
}));

// Mock de la acción createOrder
vi.mock('../../actions/orders.actions', () => ({
    createOrder: vi.fn().mockResolvedValue({})
}));

describe('CartPage Integration', () => {
    
    it('debería renderizar los productos y el total correctamente', () => {
        render(
            <BrowserRouter>
                <CartPage />
            </BrowserRouter>
        );

        expect(screen.getByText('Celular Test')).toBeInTheDocument();
        
        // CORRECCIÓN: Buscamos "Total: $1,000" para diferenciarlo del subtotal
        // Usamos una expresión regular para ignorar posibles espacios extra
        expect(screen.getByText(/Total: \$1,000/)).toBeInTheDocument();
    });

    it('debería bloquear la compra si no hay dirección', () => {
        const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
        
        render(
            <BrowserRouter>
                <CartPage />
            </BrowserRouter>
        );

        const confirmButton = screen.getByText('Confirmar Pedido');
        fireEvent.click(confirmButton);

        expect(alertSpy).toHaveBeenCalledWith(expect.stringContaining('dirección'));
        expect(ordersActions.createOrder).not.toHaveBeenCalled();
    });

    it('debería enviar el pedido al backend cuando todo está correcto', async () => {
        render(
            <BrowserRouter>
                <CartPage />
            </BrowserRouter>
        );

        const addressInput = screen.getByPlaceholderText(/av. siempre viva/i);
        fireEvent.change(addressInput, { target: { value: 'Calle Falsa 123' } });

        const confirmButton = screen.getByText('Confirmar Pedido');
        fireEvent.click(confirmButton);

        await waitFor(() => {
            expect(ordersActions.createOrder).toHaveBeenCalledTimes(1);
            expect(ordersActions.createOrder).toHaveBeenCalledWith(expect.objectContaining({
                direccionEnvio: 'Calle Falsa 123',
                precioTotal: 1000,
                items: expect.arrayContaining([
                    expect.objectContaining({
                        nombre: 'Celular Test',
                        cantidad: 2
                    })
                ])
            }));
        });
    });
});