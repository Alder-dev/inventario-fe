import { useState, useEffect } from "react";
import { categoriaService } from "../../../api/services/categoriaService";
import type { Categoria } from "../../productos/models/producto";
import { NavLink, useNavigate } from "react-router";
import Boton from "../../../components/Boton";
import confirmar from "../../../utils/confirmar";

function TablaCategorias() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const cargarCategorias = async () => {
    try {
      setLoading(true);
      const data = await categoriaService.obtenerTodos();
      setCategorias(data);
      setError(null);
    } catch (err) {
      setError("Error al cargar las categorías");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarCategorias();
  }, []);

  

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-4">
        <div
          className="alert alert-danger fw-semibold text-dark fs-4"
          role="alert"
        >
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Lista de Categorías</h2>
        <NavLink to="/categorias/crear" className="default-button">
          Crear Categoría
        </NavLink>
      </div>

      <div className="table-responsive fs-5">
        <table className="table table-hover table-striped">
          <thead className="table-dark">
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Nombre</th>
              <th scope="col">Descripción</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody className="fw-semibold align-middle">
            {categorias.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center">
                  No hay categorías registradas
                </td>
              </tr>
            ) : (
              categorias.map((categoria) => (
                <tr key={categoria.id}>
                  <td>{categoria.id}</td>
                  <td>{categoria.nombre}</td>
                  <td>{categoria.descripcion ?? "-"}</td>
                  <td>
                    <div className="align-middle d-flex">
                      <Boton
                        className="default-button"
                        onClick={() => {
                          navigate(`/categorias/${categoria.id}`);
                        }}
                      >
                        Editar
                      </Boton>

                      <Boton
                        className="default-button-secondary ms-1"
                        onClick={async () => {
                          try {
                            await confirmar(async () => {
                              await categoriaService.eliminar(categoria.id);
                              cargarCategorias();
                            });
                          } catch (err) {
                            console.error(err);
                          }
                        }}
                      >
                        Eliminar
                      </Boton>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TablaCategorias;
