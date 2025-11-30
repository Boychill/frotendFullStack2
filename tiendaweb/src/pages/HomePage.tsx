import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../actions/products.actions";
import { Product } from "../interfaces/product.interfaces";
import { CustomHeader, SearchBar } from "../sharedComponents";
import { ProductCard } from "../sharedComponents/ProductCard";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export const HomePage = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [allProducts, setAllProducts] = useState<Product[]>([]); // Copia para filtrar
    const { cart, total } = useCart();
    const navigate = useNavigate();

    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;
    
    // CORRECCIÓN SALUDO: Intenta firstName, luego email, luego Invitado
    const userName = user?.firstName || user?.email || 'Invitado';
    
    const isAdmin = user?.role === 'ADMIN';
    const isDispatcher = user?.role === 'DESPACHADOR';

    const loadData = async () => {
        try {
            const data = await getProducts();
            setAllProducts(data);
            setProducts(data);
        } catch (error) { 
            console.error(error); 
        }
    };

    useEffect(() => { loadData(); }, []);

    // BÚSQUEDA LOCAL (Frontend)
    const handleSearch = (query: string) => {
        // 1. Convertimos a minúsculas para que 'Smart' encuentre 'smartphone'
        const term = query.toLowerCase().trim();

        // 2. Si el buscador está vacío, mostramos TODOS los productos originales
        if (!term) {
            setProducts(allProducts);
            return;
        }

        // 3. Filtramos la lista maestra 'allProducts'
        const filtered = allProducts.filter(product => {
            const nombreMatch = product.nombre.toLowerCase().includes(term);
            const descMatch = product.descripcion ? product.descripcion.toLowerCase().includes(term) : false;
            
            // Retorna verdadero si coincide el nombre O la descripción
            return nombreMatch || descMatch;
        });
        
        // 4. Actualizamos la vista
        setProducts(filtered);
    };

    const handleDelete = async (id: string) => {
        if(confirm("¿Estás seguro de eliminar este producto?")) {
            await deleteProduct(id);
            loadData();
        }
    }

    const handleProductClick = (product: Product) => {
        navigate(`/product/${product.id}`, { state: { product } });
    };

    return (
        <>
            <div style={{ padding: '20px', borderBottom: '1px solid #444', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                    <h2>Hola, {userName}</h2>
                    
                    {user && (
                        <button onClick={() => navigate('/orders')} style={{backgroundColor: '#8e44ad'}}>
                            {isAdmin || isDispatcher ? '📦 Gestionar Pedidos' : '🛍️ Mis Pedidos'}
                        </button>
                    )}

                    {isAdmin && (
                        <button onClick={() => navigate('/admin/inventory')} style={{backgroundColor: '#2980b9'}}>
                            Gestión de Inventario
                        </button>
                    )}
                </div>

                <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                    <SearchBar placeHolder="Buscar producto..." onQuery={handleSearch} />
                    
                    <div style={{marginLeft: '15px'}}>
                        <span>🛒 {cart.length} | ${total.toLocaleString()}</span>
                        <button onClick={() => navigate('/cart')} style={{marginLeft: '5px', backgroundColor: '#27ae60'}}>
                            Ver Carrito
                        </button>
                    </div>
                    
                    {user ? (
                        <button onClick={() => { localStorage.clear(); navigate('/login'); }} style={{marginLeft: '10px', backgroundColor: '#c0392b'}}>Salir</button>
                    ) : (
                        <button onClick={() => navigate('/login')} style={{marginLeft: '10px'}}>Ingresar</button>
                    )}
                </div>
            </div>

            <CustomHeader title="Catálogo" />

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
                {products.length > 0 ? products.map(product => (
                    <div key={product.id} onClick={() => handleProductClick(product)} style={{cursor: 'pointer'}}>
                        <ProductCard product={product} />
                        {isAdmin && (
                            <div style={{textAlign: 'center', marginTop: '-10px', marginBottom: '20px'}}>
                                <button 
                                    onClick={(e) => { e.stopPropagation(); handleDelete(product.id); }} 
                                    style={{backgroundColor: 'red', marginTop: '5px'}}
                                >
                                    Eliminar
                                </button>
                            </div>
                        )}
                    </div>
                )) : (
                    <p style={{marginTop: '20px'}}>No se encontraron productos.</p>
                )}
            </div>
        </>
    )
}