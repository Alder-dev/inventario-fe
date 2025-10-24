import clienteAxios from '../clienteAxios';

interface Producto {
  id: number;
  nombre: string;
  precio: number;
  valor: number;
  stock: number;
  categoriaId: number;
  fecha_creacion: string;
  categoria?: {
    id: number;
    nombre: string;
    descripcion: string | null;
  };
}

interface CrearProductoDto {
  nombre: string;
  precio: number;
  valor: number;
  stock: number;
  categoriaId: number;
}

interface ActualizarProductoDto {
  nombre?: string;
  precio?: number;
  valor?: number;
  stock?: number;
  categoriaId?: number;
}

export const productoService = {
  obtenerTodos: async (): Promise<Producto[]> => {
    const { data } = await clienteAxios.get('/productos');
    return data;
  },

  obtenerPorId: async (id: number): Promise<Producto> => {
    const { data } = await clienteAxios.get(`/productos/${id}`);
    return data;
  },

  crear: async (producto: CrearProductoDto): Promise<Producto> => {
    const { data } = await clienteAxios.post('/productos', producto);
    return data;
  },

  actualizar: async (id: number, producto: ActualizarProductoDto): Promise<Producto> => {
    const { data } = await clienteAxios.put(`/productos/${id}`, producto);
    return data;
  },

  eliminar: async (id: number): Promise<Producto> => {
    const { data } = await clienteAxios.delete(`/productos/${id}`);
    return data;
  }
};