import { render, screen, act } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { CartProvider, useCart } from '../CartContext';
import { Product } from '../../interfaces/product.interfaces';

const TestComponent = () => {
    const { cart, addToCart, updateQuantity, removeFromCart, clearCart, total } = useCart();

    const dummyProduct: Product = {
        id: '1',
        nombre: 'Mouse Gamer',
        descripcion: 'RGB',
        precio: 1000,
        stock: 5,
        categorias: [],
        imageUrl: ''
    };

    return (
        <div>
            <div data-testid="total">{total}</div>
            <div data-testid="count">{cart.length}</div>
            {cart.map(item => (
                <div key={item.id} data-testid={`qty-${item.id}`}>
                    {item.quantity}
                </div>
            ))}
            
            <button onClick={() => addToCart(dummyProduct, 1)}>Agregar</button>
            <button onClick={() => updateQuantity('1', 10)}>Intentar Exceder Stock</button>
            <button onClick={() => removeFromCart('1')}>Eliminar</button>
            <button onClick={() => clearCart()}>Vaciar</button>
        </div>
    );
};

describe('CartContext Logic', () => {
    
    it('debería iniciar con el carrito vacío y total 0', () => {
        render(
            <CartProvider>
                <TestComponent />
            </CartProvider>
        );

        expect(screen.getByTestId('total')).toHaveTextContent('0');
        expect(screen.getByTestId('count')).toHaveTextContent('0');
    });

    it('debería agregar un producto y sumar el total correctamente', () => {
        render(
            <CartProvider>
                <TestComponent />
            </CartProvider>
        );

        const addButton = screen.getByText('Agregar');
        
        act(() => { addButton.click(); });

        expect(screen.getByTestId('count')).toHaveTextContent('1');
        expect(screen.getByTestId('total')).toHaveTextContent('1000');
        expect(screen.getByTestId('qty-1')).toHaveTextContent('1');
    });

    it('debería acumular cantidad si se agrega el mismo producto', () => {
        render(
            <CartProvider>
                <TestComponent />
            </CartProvider>
        );

        const addButton = screen.getByText('Agregar');
        
        act(() => { addButton.click(); });
        act(() => { addButton.click(); });

        expect(screen.getByTestId('count')).toHaveTextContent('1');
        expect(screen.getByTestId('qty-1')).toHaveTextContent('2');
        expect(screen.getByTestId('total')).toHaveTextContent('2000');
    });

    it('debería impedir exceder el stock disponible', () => {
        vi.spyOn(window, 'alert').mockImplementation(() => {});

        render(
            <CartProvider>
                <TestComponent />
            </CartProvider>
        );

        act(() => { screen.getByText('Agregar').click(); });

        const exceedButton = screen.getByText('Intentar Exceder Stock');
        act(() => { exceedButton.click(); });

        expect(window.alert).toHaveBeenCalledWith(expect.stringContaining('límite de stock'));
        expect(screen.getByTestId('qty-1')).toHaveTextContent('5');
        expect(screen.getByTestId('total')).toHaveTextContent('5000');
    });

    it('debería vaciar el carrito', () => {
        render(
            <CartProvider>
                <TestComponent />
            </CartProvider>
        );

        // Agregamos algo primero
        act(() => { screen.getByText('Agregar').click(); });
        
        // CORRECCIÓN: Verificamos que el total sea 1000 en vez de buscar que "no tenga 0"
        expect(screen.getByTestId('total')).toHaveTextContent('1000');

        // Vaciamos
        act(() => { screen.getByText('Vaciar').click(); });
        
        // Verificamos que volvió a 0
        expect(screen.getByTestId('total')).toHaveTextContent('0');
        expect(screen.getByTestId('count')).toHaveTextContent('0');
    });
});