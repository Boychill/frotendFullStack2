import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { ProductCard } from '../ProductCard';
import { Product } from '../../interfaces/product.interfaces';

// Mock del contexto
const mockAddToCart = vi.fn();
vi.mock('../../context/CartContext', () => ({
    useCart: () => ({
        addToCart: mockAddToCart,
        cart: []
    })
}));

const mockProduct: Product = {
    id: '1',
    nombre: 'Laptop Gamer',
    descripcion: 'Super potente',
    precio: 1500,
    stock: 5,
    categorias: ['Tecnología'],
    imageUrl: 'http://img.com/laptop.jpg'
};

const mockProductNoStock: Product = {
    ...mockProduct,
    stock: 0,
    id: '2'
};

describe('ProductCard Component', () => {
    
    it('debería renderizar la información del producto correctamente', () => {
        render(<ProductCard product={mockProduct} />);
        
        expect(screen.getByText('Laptop Gamer')).toBeInTheDocument();
        
        // Usamos una expresión regular para ser flexibles con el formato del precio
        // (el HTML a veces separa el signo $ del número)
        expect(screen.getByText((content) => content.includes('1,500'))).toBeInTheDocument();
        
        // CORREGIDO: Tu componente dice "Stock: 5", no "5 disp."
        expect(screen.getByText(/Stock: 5/i)).toBeInTheDocument();
    });

    it('debería tener el botón de agregar habilitado si hay stock', () => {
        render(<ProductCard product={mockProduct} />);
        
        // CORREGIDO: Tu botón dice "Agregar", no "Ver Detalles"
        const button = screen.getByRole('button', { name: /agregar/i });
        expect(button).toBeEnabled();
    });

    it('debería mostrar "AGOTADO" y deshabilitar botón cuando stock es 0', () => {
        render(<ProductCard product={mockProductNoStock} />);
        
        // CORREGIDO: Tu componente muestra "AGOTADO"
        expect(screen.getByText('AGOTADO')).toBeInTheDocument();
        
        // CORREGIDO: El botón deshabilitado dice "No disponible"
        const button = screen.getByRole('button', { name: /no disponible/i });
        expect(button).toBeDisabled();
    });
});