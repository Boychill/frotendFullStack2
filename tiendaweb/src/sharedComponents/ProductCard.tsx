import { useState } from "react";
import { Product } from "../interfaces/product.interfaces";
import { useCart } from "../context/CartContext";

interface Props {
    product: Product;
}

export const ProductCard = ({ product }: Props) => {
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);

    const hasStock = product.stock > 0;

    const handleAdd = () => {
        if (quantity > product.stock) {
            alert("No puedes agregar más del stock disponible");
            return;
        }
        addToCart(product, quantity);
        alert(`Se agregaron ${quantity} ${product.nombre} al carrito`);
    };

    return (
        <div style={{ 
            border: '1px solid #444', 
            borderRadius: '8px', 
            padding: '16px', 
            margin: '10px',
            width: '280px',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: '#242424',
            color: 'white',
            boxShadow: '0 4px 8px rgba(0,0,0,0.3)'
        }}>
            <img 
                src={product.imageUrl || 'https://via.placeholder.com/150'} 
                alt={product.nombre} 
                style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '4px', opacity: hasStock ? 1 : 0.5 }}
            />
            
            <h3 style={{margin: '10px 0'}}>{product.nombre}</h3>
            
            {/* Sección de Precio y Stock */}
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
                <span style={{ fontSize: '1.2em', fontWeight: 'bold', color: '#2ecc71' }}>
                    ${product.precio.toLocaleString()}
                </span>
                <span style={{ color: hasStock ? '#ccc' : 'red' }}>
                    {hasStock ? `Stock: ${product.stock}` : 'AGOTADO'}
                </span>
            </div>
            
            <div style={{ marginTop: 'auto', width: '100%', display: 'flex', gap: '5px' }}>
                {hasStock ? (
                    <>
                        <input 
                            type="number" 
                            min="1" 
                            max={product.stock}
                            value={quantity}
                            onChange={(e) => setQuantity(Number(e.target.value))}
                            style={{ width: '60px', padding: '5px', borderRadius: '4px', border: '1px solid #555', backgroundColor: '#333', color: 'white' }}
                        />
                        <button 
                            onClick={handleAdd}
                            style={{ flex: 1, backgroundColor: '#3498db', cursor: 'pointer', border: 'none', borderRadius: '4px', color: 'white' }}
                        >
                            Agregar
                        </button>
                    </>
                ) : (
                    <button disabled style={{ width: '100%', backgroundColor: '#555', cursor: 'not-allowed', padding: '8px', border: 'none', borderRadius: '4px' }}>
                        No disponible
                    </button>
                )}
            </div>
        </div>
    )
}