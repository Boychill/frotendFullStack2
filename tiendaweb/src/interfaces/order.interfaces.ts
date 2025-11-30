export enum OrderStatus {
    PENDIENTE = 'PENDIENTE',
    PAGADO = 'PAGADO',
    ENVIADO = 'ENVIADO',
    ENTREGADO = 'ENTREGADO',
    CANCELADO = 'CANCELADO'
}

export interface OrderItem {
    productId: string;
    nombre: string;
    cantidad: number;
    precio: number;
}

export interface Order {
    id?: string;
    userId?: string;
    createdAt?: string;
    status?: OrderStatus;
    precioTotal: number;
    direccionEnvio: string;
    items: OrderItem[];
}