import clienteAxios from '../clienteAxios';

interface Categoria {
  id: number;
  nombre: string;
  descripcion: string | null;
}

interface CrearCategoriaDto {
  nombre: string;
  descripcion?: string;
}

interface ActualizarCategoriaDto {
  nombre?: string;
  descripcion?: string;
}

export const categoriaService = {
  obtenerTodos: async (): Promise<Categoria[]> => {
    const { data } = await clienteAxios.get('/categorias');
    return data;
  },

  obtenerPorId: async (id: number): Promise<Categoria> => {
    const { data } = await clienteAxios.get(`/categorias/${id}`);
    return data;
  },

  crear: async (categoria: CrearCategoriaDto): Promise<Categoria> => {
    const { data } = await clienteAxios.post('/categorias', categoria);
    return data;
  },

  actualizar: async (id: number, categoria: ActualizarCategoriaDto): Promise<Categoria> => {
    const { data } = await clienteAxios.put(`/categorias/${id}`, categoria);
    return data;
  },

  eliminar: async (id: number): Promise<Categoria> => {
    const { data } = await clienteAxios.delete(`/categorias/${id}`);
    return data;
  }
};