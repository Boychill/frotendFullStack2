import { createContext, useState, useContext, ReactNode } from 'react';
import { Product } from '../interfaces/product.interfaces';

export interface CartItem extends Product {
    quantity: number;
}

interface CartContextType {
    cart: CartItem[];
    addToCart: (product: Product, amount?: number) => void;
    updateQuantity: (productId: string, newQuantity: number) => void; // <--- NUEVA FUNCIÓN
    removeFromCart: (productId: string) => void;
    clearCart: () => void;
    total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [cart, setCart] = useState<CartItem[]>([]);

    const addToCart = (product: Product, amount: number = 1) => {
        setCart(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                // Validamos que no exceda el stock total
                const newQuantity = existing.quantity + amount;
                if (newQuantity > product.stock) {
                    alert(`Solo quedan ${product.stock} unidades disponibles.`);
                    return prev;
                }
                return prev.map(item => 
                    item.id === product.id ? { ...item, quantity: newQuantity } : item
                );
            }
            return [...prev, { ...product, quantity: amount }];
        });
    };

    // Nueva función para el Carrito
    const updateQuantity = (productId: string, newQuantity: number) => {
        setCart(prev => prev.map(item => {
            if (item.id === productId) {
                // Evitar negativos o exceder stock
                if (newQuantity < 1) return item;
                if (newQuantity > item.stock) {
                    alert("Has alcanzado el límite de stock disponible");
                    return { ...item, quantity: item.stock };
                }
                return { ...item, quantity: newQuantity };
            }
            return item;
        }));
    };

    const removeFromCart = (id: string) => {
        setCart(prev => prev.filter(item => item.id !== id));
    };

    const clearCart = () => setCart([]);

    const total = cart.reduce((acc, item) => acc + (item.precio * item.quantity), 0);

    return (
        <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeFromCart, clearCart, total }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) throw new Error("useCart debe usarse dentro de CartProvider");
    return context;
};