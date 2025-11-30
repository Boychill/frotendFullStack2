import { useEffect, useState } from "react";
import { getMyOrders, getAllOrders, updateOrderStatus } from "../actions/orders.actions";
import { Order, OrderStatus } from "../interfaces/order.interfaces";
import { CustomHeader, SearchBar } from "../sharedComponents"; // <--- Importamos SearchBar
import { useNavigate } from "react-router-dom";

export const OrdersPage = () => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [filteredOrders, setFilteredOrders] = useState<Order[]>([]); // <--- Estado para lista filtrada
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;
    const canManage = user?.role === 'ADMIN' || user?.role === 'DESPACHADOR';

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const data = canManage ? await getAllOrders() : await getMyOrders();
                setOrders(data);
                setFilteredOrders(data); // Inicializamos la lista filtrada
            } catch (error) {
                console.error(error);
                alert("Error al cargar pedidos");
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, [canManage]);

    // --- LÓGICA DE BÚSQUEDA ---
    const handleSearch = (query: string) => {
        const term = query.toLowerCase().trim();
        if (!term) {
            setFilteredOrders(orders); // Si está vacío, mostramos todo
            return;
        }
        
        // Filtramos por ID del pedido
        const results = orders.filter(order => 
            order.id?.toLowerCase().includes(term)
        );
        setFilteredOrders(results);
    };

    const handleStatusChange = async (id: string, newStatus: OrderStatus) => {
        try {
            await updateOrderStatus(id, newStatus);
            // Actualizamos ambas listas para mantener la sincronía
            const updateList = (list: Order[]) => list.map(o => o.id === id ? { ...o, status: newStatus } : o);
            setOrders(prev => updateList(prev));
            setFilteredOrders(prev => updateList(prev));
        } catch (error) {
            alert("No se pudo actualizar el estado");
        }
    };

    const handleProductClick = (productId: string) => {
        navigate(`/product/${productId}`);
    };

    const openMaps = (address: string) => {
        const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
        window.open(url, '_blank');
    };

    return (
        <div style={{ padding: '20px' }}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
                <button onClick={() => navigate('/')} style={{ backgroundColor: '#34495e' }}>
                    ← Volver al Catálogo
                </button>
                
                {/* --- BARRA DE BÚSQUEDA --- */}
                <div style={{width: '300px'}}>
                    <SearchBar placeHolder="Buscar por ID de pedido..." onQuery={handleSearch} />
                </div>
            </div>

            <CustomHeader title={canManage ? "Gestión de Pedidos" : "Mis Pedidos"} />

            {loading ? <p>Cargando...</p> : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {filteredOrders.length === 0 && <p>No se encontraron pedidos.</p>}
                    
                    {/* Renderizamos filteredOrders en lugar de orders */}
                    {filteredOrders.map(order => (
                        <div key={order.id} style={{ border: '1px solid #555', padding: '20px', borderRadius: '10px', backgroundColor: '#2c3e50', boxShadow: '0 4px 6px rgba(0,0,0,0.3)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #444', paddingBottom: '10px', marginBottom: '15px' }}>
                                <div>
                                    <h3 style={{margin: 0, color: '#ecf0f1'}}>Pedido #{order.id?.substring(0, 8)}...</h3>
                                    <span style={{fontSize: '0.8em', color: '#95a5a6'}}>ID Completo: {order.id}</span>
                                    <br/>
                                    <span style={{fontSize: '0.9em', color: '#bdc3c7'}}>{new Date(order.createdAt!).toLocaleString()}</span>
                                </div>
                                <div style={{textAlign: 'right'}}>
                                    <span style={{ 
                                        padding: '5px 10px', 
                                        borderRadius: '5px', 
                                        fontWeight: 'bold',
                                        backgroundColor: order.status === 'ENTREGADO' ? '#27ae60' : '#f39c12',
                                        color: 'white'
                                    }}>
                                        {order.status}
                                    </span>
                                </div>
                            </div>
                            
                            <table style={{width: '100%', marginBottom: '15px', color: '#ecf0f1'}}>
                                <tbody>
                                    {order.items.map((item, index) => (
                                        <tr key={index}>
                                            <td style={{padding: '5px'}}>{item.cantidad} x</td>
                                            <td 
                                                style={{fontWeight: 'bold', cursor: 'pointer', textDecoration: 'underline', color: '#3498db'}}
                                                onClick={() => handleProductClick(item.productId)}
                                                title="Ver detalle del producto"
                                            >
                                                {item.nombre}
                                            </td>
                                            <td style={{textAlign: 'right'}}>${(item.precio * item.cantidad).toLocaleString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #444', paddingTop: '15px' }}>
                                <div style={{display: 'flex', flexDirection: 'column', gap: '5px'}}>
                                    <span style={{color: '#95a5a6', fontSize: '0.9em'}}>Envío a:</span>
                                    <strong 
                                        onClick={() => openMaps(order.direccionEnvio)}
                                        style={{cursor: 'pointer', color: '#3498db', textDecoration: 'underline'}}
                                        title="Ver en Google Maps"
                                    >
                                        📍 {order.direccionEnvio}
                                    </strong>
                                </div>
                                <h2 style={{margin: 0, color: '#2ecc71'}}>${order.precioTotal.toLocaleString()}</h2>
                            </div>

                            {canManage && (
                                <div style={{marginTop: '15px', paddingTop: '15px', borderTop: '1px dashed #555'}}>
                                    <label>Cambiar Estado: </label>
                                    <select 
                                        value={order.status} 
                                        onChange={(e) => handleStatusChange(order.id!, e.target.value as OrderStatus)}
                                        style={{ padding: '5px', color: 'black', marginLeft: '10px' }}
                                    >
                                        {Object.values(OrderStatus).map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};