import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../actions/products.actions"; // Asegúrate de exportar updateProduct
import { Product } from "../interfaces/product.interfaces";
import { CustomHeader } from "../sharedComponents";
import { useNavigate } from "react-router-dom";

export const InventoryPage = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const data = await getProducts();
        setProducts(data);
    };

    const handleDelete = async (id: string) => {
        if(confirm("¿Eliminar este producto permanentemente?")) {
            try {
                await deleteProduct(id);
                loadData();
            } catch (error) {
                alert("Error al eliminar");
            }
        }
    }

    return (
        <div style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <CustomHeader title="Gestión de Inventario" text="Panel de Administrador" />
                <button 
                    onClick={() => navigate('/admin/product-form')} // Reutilizaremos el form para crear/editar
                    style={{ backgroundColor: '#2980b9' }}
                >
                    + Nuevo Producto
                </button>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', backgroundColor: '#2c3e50' }}>
                <thead>
                    <tr style={{ backgroundColor: '#34495e', color: 'white', textAlign: 'left' }}>
                        <th style={{padding: '10px'}}>Imagen</th>
                        <th>Nombre</th>
                        <th>Stock</th>
                        <th>Precio</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(p => (
                        <tr key={p.id} style={{ borderBottom: '1px solid #7f8c8d' }}>
                            <td style={{padding: '10px'}}>
                                <img src={p.imageUrl} alt={p.nombre} style={{width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px'}} />
                            </td>
                            <td>{p.nombre}</td>
                            <td style={{ color: p.stock < 5 ? '#e74c3c' : '#2ecc71', fontWeight: 'bold' }}>
                                {p.stock}
                            </td>
                            <td>${p.precio}</td>
                            <td>
                                <button 
                                    onClick={() => navigate(`/admin/product-form/${p.id}`, { state: { product: p } })}
                                    style={{ marginRight: '10px', backgroundColor: '#f39c12', color: 'black' }}
                                >
                                    Editar
                                </button>
                                <button 
                                    onClick={() => handleDelete(p.id)}
                                    style={{ backgroundColor: '#c0392b' }}
                                >
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            
            <button onClick={() => navigate('/')} style={{marginTop: '20px', backgroundColor: '#7f8c8d'}}>
                Volver al Catálogo
            </button>
        </div>
    );
};