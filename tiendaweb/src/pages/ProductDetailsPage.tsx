import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Product } from "../interfaces/product.interfaces";
import { useCart } from "../context/CartContext";
import { useState, useEffect } from "react";
import { getProducts } from "../actions/products.actions"; // Importamos la acción para buscar

export const ProductDetailsPage = () => {
    const { id } = useParams(); // Obtenemos el ID de la URL
    const location = useLocation();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    
    // Intentamos obtener el producto del estado (si venimos del Home)
    const stateProduct = location.state?.product as Product;
    
    // Estado local para el producto y carga
    const [product, setProduct] = useState<Product | null>(stateProduct || null);
    const [loading, setLoading] = useState(!stateProduct);
    const [quantity, setQuantity] = useState(1);

    // Efecto: Si no tenemos el producto (ej. venimos de pedidos), lo buscamos
    useEffect(() => {
        if (!product && id) {
            const fetchProduct = async () => {
                try {
                    // Nota: Idealmente usarías una acción getProductById(id)
                    // Por ahora reutilizamos getProducts y filtramos en el cliente
                    const allProducts = await getProducts();
                    const found = allProducts.find(p => p.id === id);
                    setProduct(found || null);
                } catch (error) {
                    console.error("Error buscando producto", error);
                } finally {
                    setLoading(false);
                }
            };
            fetchProduct();
        }
    }, [id, product]);

    if (loading) return <div className="content-center"><p>Cargando detalles...</p></div>;
    
    if (!product) return (
        <div className="content-center">
            <p>Producto no encontrado o eliminado.</p>
            <button onClick={() => navigate('/')}>Ir al Catálogo</button>
        </div>
    );

    const hasStock = product.stock > 0;

    const handleAddToCart = () => {
        if (quantity > product.stock) {
            alert("No hay suficiente stock");
            return;
        }
        addToCart(product, quantity);
        alert("Producto agregado al carrito");
        navigate(-1);
    };

    return (
        <div className="content-center" style={{ padding: '20px' }}>
            <button onClick={() => navigate(-1)} style={{alignSelf: 'flex-start', marginBottom: '20px', backgroundColor: '#34495e'}}>
                ← Volver
            </button>

            <div style={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                gap: '40px', 
                maxWidth: '900px', 
                backgroundColor: '#242424', 
                padding: '30px', 
                borderRadius: '15px',
                border: '1px solid #444'
            }}>
                <img 
                    src={product.imageUrl || 'https://via.placeholder.com/300'} 
                    alt={product.nombre} 
                    style={{ width: '350px', height: '350px', objectFit: 'cover', borderRadius: '10px' }}
                />

                <div style={{ flex: 1, textAlign: 'left', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <h1 style={{ fontSize: '2.5em', marginBottom: '10px' }}>{product.nombre}</h1>
                    <p style={{ fontSize: '1.1em', color: '#ccc', marginBottom: '20px' }}>{product.descripcion}</p>
                    
                    <div style={{ marginBottom: '20px' }}>
                        {product.categorias.map(cat => (
                            <span key={cat} style={{ backgroundColor: '#8e44ad', padding: '5px 10px', borderRadius: '15px', fontSize: '0.8em', marginRight: '5px' }}>
                                {cat}
                            </span>
                        ))}
                    </div>

                    <h2 style={{ color: '#2ecc71', fontSize: '2em' }}>${product.precio.toLocaleString()}</h2>
                    
                    <p style={{ color: hasStock ? '#ccc' : 'red', fontWeight: 'bold', marginBottom: '20px' }}>
                        {hasStock ? `Stock disponible: ${product.stock}` : 'AGOTADO'}
                    </p>

                    {hasStock && (
                        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                            <label>Cantidad:</label>
                            <input 
                                type="number" 
                                min="1" 
                                max={product.stock} 
                                value={quantity}
                                onChange={(e) => setQuantity(Number(e.target.value))}
                                style={{ width: '60px', padding: '10px', fontSize: '1.1em', textAlign: 'center' }}
                            />
                            <button 
                                onClick={handleAddToCart}
                                style={{ backgroundColor: '#3498db', padding: '10px 30px', fontSize: '1.1em' }}
                            >
                                Agregar al Carrito
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};