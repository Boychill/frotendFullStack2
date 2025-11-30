import { useState } from "react";
import { useCart } from "../context/CartContext";
import { CustomHeader } from "../sharedComponents";
import { useNavigate } from "react-router-dom";
import { createOrder } from "../actions/orders.actions";
import { OrderItem } from "../interfaces/order.interfaces";

export const CartPage = () => {
    // Importamos updateQuantity
    const { cart, removeFromCart, updateQuantity, total, clearCart } = useCart();
    const navigate = useNavigate();
    const [address, setAddress] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleCheckout = async () => {
        if (!address.trim()) {
            alert("Por favor ingresa una dirección de envío");
            return;
        }
        setIsSubmitting(true);
        try {
            const orderItems: OrderItem[] = cart.map(item => ({
                productId: item.id,
                nombre: item.nombre,
                cantidad: item.quantity,
                precio: item.precio
            }));
            const newOrder = {
                items: orderItems,
                precioTotal: total,
                direccionEnvio: address
            };
            await createOrder(newOrder);
            alert("¡Pedido realizado con éxito!");
            clearCart();
            navigate('/orders');
        } catch (error) {
            console.error(error);
            alert("Error al procesar el pedido.");
        } finally {
            setIsSubmitting(false);
        }
    }

    if (cart.length === 0) return (  <div className="content-center"><h2>Vacío</h2><button onClick={() => navigate('/')}>Volver</button></div> );

    return (
        <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
            <button onClick={() => navigate('/')} style={{ marginBottom: '20px', backgroundColor: '#34495e' }}>← Volver</button>
            <CustomHeader title="Tu Carrito de Compras" />
            
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', backgroundColor: '#333' }}>
                <thead>
                    <tr style={{ backgroundColor: '#444', color: 'white' }}>
                        <th style={{padding: '10px'}}>Producto</th>
                        <th>Precio</th>
                        <th>Cantidad</th>
                        <th>Subtotal</th>
                        <th>Acción</th>
                    </tr>
                </thead>
                <tbody>
                    {cart.map(item => (
                        <tr key={item.id} style={{ borderBottom: '1px solid #555', textAlign: 'center' }}>
                            <td style={{padding: '10px', display: 'flex', alignItems: 'center', gap: '10px'}}>
                                <img src={item.imageUrl} alt={item.nombre} style={{width: '50px', height: '50px', objectFit: 'cover'}} />
                                {item.nombre}
                            </td>
                            <td>${item.precio.toLocaleString()}</td>
                            
                            {/* CONTROLES DE CANTIDAD */}
                            <td>
                                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px'}}>
                                    <button 
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        style={{padding: '2px 8px', backgroundColor: '#e67e22'}}
                                    > - </button>
                                    
                                    <span>{item.quantity}</span>
                                    
                                    <button 
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        style={{padding: '2px 8px', backgroundColor: '#27ae60'}}
                                        disabled={item.quantity >= item.stock}
                                    > + </button>
                                </div>
                                <span style={{fontSize: '0.8em', color: '#aaa'}}>Max: {item.stock}</span>
                            </td>

                            <td>${(item.precio * item.quantity).toLocaleString()}</td>
                            <td>
                                <button onClick={() => removeFromCart(item.id)} style={{ backgroundColor: '#c0392b', padding: '5px 10px', fontSize: '12px' }}>X</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            
            {/* ... Resto del componente (Total y Dirección) igual ... */}
            <div style={{ marginTop: '30px', textAlign: 'right', fontSize: '1.5em' }}><strong>Total: ${total.toLocaleString()}</strong></div>
            <div style={{ marginTop: '20px', backgroundColor: '#444', padding: '20px', borderRadius: '8px' }}>
                <label>Dirección de Envío:</label>
                <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Ej: Av. Siempre Viva 742" style={{ width: '100%', padding: '10px', color: 'black', margin: '10px 0' }} />
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px' }}>
                    <button onClick={clearCart} style={{ backgroundColor: '#7f8c8d' }} disabled={isSubmitting}>Vaciar</button>
                    <button onClick={handleCheckout} style={{ backgroundColor: '#27ae60' }} disabled={isSubmitting}>Confirmar Pedido</button>
                </div>
            </div>
        </div>
    );
};