export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  valor: number;
  stock: number;
  categoriaId: number;
  fecha_creacion: string;
  categoria?: Categoria;
}

export interface Categoria {
  id: number;
  nombre: string;
  descripcion: string | null;
}

export interface CrearProductoDto {
  nombre: string;
  precio: number;
  valor: number;
  stock: number;
  categoriaId: number;
}

export interface ActualizarProductoDto {
  nombre?: string;
  precio?: number;
  valor?: number;
  stock?: number;
  categoriaId?: number;
}