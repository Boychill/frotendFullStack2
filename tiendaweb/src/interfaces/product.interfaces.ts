export interface Product {
    id: string;
    nombre: string;
    descripcion: string;
    precio: number;
    stock: number;
    categorias: string[];
    imageUrl: string;
}