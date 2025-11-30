import { Product } from '../interfaces/product.interfaces';

// --- GET (Ya lo tenías) ---
export const getProducts = async (): Promise<Product[]> => {
    const response = await fetch('/api/catalogo');
    if (!response.ok) throw new Error('Error al cargar catálogo');
    return await response.json();
}

// --- POST (Crear Producto - SOLO ADMIN) ---
export const createProduct = async (product: Partial<Product>, imageFile: File | null): Promise<Product> => {
    const token = localStorage.getItem('token');
    
    // 1. Crear FormData porque el backend espera multipart/form-data
    const formData = new FormData();
    
    // El backend espera el objeto Product como un Blob JSON en la parte "product"
    const productBlob = new Blob([JSON.stringify(product)], {
        type: 'application/json'
    });
    formData.append('product', productBlob);

    // El backend espera la imagen en la parte "image"
    if (imageFile) {
        formData.append('image', imageFile);
    }

    const response = await fetch('/api/catalogo', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}` // Importante: Token de Admin
            // NO agregar 'Content-Type': 'multipart/form-data', el navegador lo pone solo
        },
        body: formData
    });

    if (!response.ok) throw new Error('Error al crear producto');
    return await response.json();
}

// --- DELETE (Eliminar Producto - SOLO ADMIN) ---
export const deleteProduct = async (id: string): Promise<void> => {
    const token = localStorage.getItem('token');
    const response = await fetch(`/api/catalogo/${id}`, {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });

    if (!response.ok) throw new Error('Error al eliminar producto');
}
// --- PUT (Actualizar Producto - SOLO ADMIN) ---
export const updateProduct = async (id: string, product: Partial<Product>): Promise<Product> => {
    const token = localStorage.getItem('token');
    
    // IMPORTANTE: Tu backend espera JSON para actualizar, NO Multipart
    const response = await fetch(`/api/catalogo/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(product)
    });

    if (!response.ok) throw new Error('Error al actualizar producto');
    return await response.json();
}
export const searchProducts = async (query: string): Promise<Product[]> => {
    // Si el query está vacío, traemos todos
    if(!query.trim()) return getProducts();

    const response = await fetch(`/api/catalogo/search?q=${query}`);
    if (!response.ok) throw new Error('Error en la búsqueda');
    return await response.json();
}