import { useState, useEffect } from 'react';
import { createProduct, updateProduct } from '../actions/products.actions';
import { CustomHeader } from '../sharedComponents';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { Product } from '../interfaces/product.interfaces';

export const ProductFormPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { id } = useParams(); // Si hay ID en la URL, es edición
    
    // Si venimos de "Editar", recibimos el producto en el state
    const existingProduct = location.state?.product as Product;

    const [form, setForm] = useState({
        nombre: '',
        descripcion: '',
        precio: 0,
        stock: 0,
        categorias: ''
    });
    const [image, setImage] = useState<File | null>(null);

    useEffect(() => {
        if (existingProduct) {
            setForm({
                nombre: existingProduct.nombre,
                descripcion: existingProduct.descripcion,
                precio: existingProduct.precio,
                stock: existingProduct.stock,
                categorias: existingProduct.categorias.join(', ')
            });
        }
    }, [existingProduct]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const productData = {
                ...form,
                categorias: form.categorias.split(',').map(c => c.trim())
            };

            if (id && existingProduct) {
                // MODO EDICIÓN
                await updateProduct(id, productData);
                alert("Producto actualizado!");
            } else {
                // MODO CREACIÓN
                await createProduct(productData, image);
                alert("Producto creado!");
            }
            navigate('/admin/inventory'); // Volver al inventario
        } catch (error) {
            console.error(error);
            alert("Error al guardar.");
        }
    }

    return (
        <div className="content-center">
            <CustomHeader title={id ? "Editar Producto" : "Nuevo Producto"} />
            
            <form onSubmit={handleSubmit} className="search-container" style={{flexDirection: 'column', gap: '15px'}}>
                <input type="text" placeholder="Nombre" value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} required />
                <input type="text" placeholder="Descripción" value={form.descripcion} onChange={e => setForm({...form, descripcion: e.target.value})} />
                <label>Precio:</label>
                <input type="number" placeholder="Precio" value={form.precio} onChange={e => setForm({...form, precio: Number(e.target.value)})} required />
                <label>Stock:</label>
                <input type="number" placeholder="Stock" value={form.stock} onChange={e => setForm({...form, stock: Number(e.target.value)})} required />
                <input type="text" placeholder="Categorías (a, b, c)" value={form.categorias} onChange={e => setForm({...form, categorias: e.target.value})} />
                
                {!id && (
                    <>
                        <label>Imagen:</label>
                        <input type="file" onChange={e => setImage(e.target.files ? e.target.files[0] : null)} />
                    </>
                )}
                {/* Nota: Tu backend actual no soporta actualizar imagen en el PUT, solo en el POST */}

                <button type="submit">{id ? "Actualizar" : "Crear"}</button>
                <button type="button" onClick={() => navigate('/admin/inventory')} style={{backgroundColor: '#7f8c8d'}}>Cancelar</button>
            </form>
        </div>
    );
};