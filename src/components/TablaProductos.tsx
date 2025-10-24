import { useState, useEffect } from "react";
import { productoService } from "../api/services/productoServices";
import type { Producto } from "../features/productos/models/producto";
import { NavLink, useNavigate } from "react-router";
import Boton from "./Boton";
import confirmar from "../utils/confirmar";

function TablaProductos() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const cargarProductos = async () => {
    try {
      setLoading(true);
      const data = await productoService.obtenerTodos();
      setProductos(data);
      setError(null);
    } catch (err) {
      setError("Error al cargar los productos");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  

  const formatearFecha = (fecha: string) => {
    return new Date(fecha).toLocaleDateString("es-CO");
  };

  const formatearPrecio = (precio: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
    }).format(precio);
  };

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
        <h2>Lista de Productos</h2>
        <NavLink to="/productos/crear" className="default-button">
          Crear Producto
        </NavLink>
      </div>

      <div className="table-responsive fs-5">
        <table className="table table-hover table-striped">
          <thead className="table-dark">
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Fecha de creación</th>
              <th scope="col">Nombre</th>
              <th scope="col">Categoría</th>
              <th scope="col">Precio</th>
              <th scope="col">Valor</th>
              <th scope="col">Stock</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody className="fw-semibold align-middle">
            {productos.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center">
                  No hay productos registrados
                </td>
              </tr>
            ) : (
              productos.map((producto) => (
                <tr key={producto.id}>
                  <td>{producto.id}</td>
                  <td>{formatearFecha(producto.fecha_creacion)}</td>
                  <td>{producto.nombre}</td>
                  <td>{producto.categoria?.nombre || "Sin categoría"}</td>
                  <td>{formatearPrecio(producto.precio)}</td>
                  <td>{formatearPrecio(producto.valor)}</td>
                  <td>
                    <span
                      className={`fs-5 badge ${
                        producto.stock > 5
                          ? "bg-success"
                          : producto.stock > 0
                          ? "bg-warning"
                          : "bg-danger"
                      }`}
                    >
                      {producto.stock}
                    </span>
                  </td>
                  <td>
                    <div className="align-middle d-flex">
                      <Boton
                        className="default-button"
                        onClick={() => {
                          navigate(`/productos/editar/${producto.id}`);
                        }}
                      >
                        Editar
                      </Boton>
                      <Boton
                        className="default-button-secondary ms-1"
                        onClick={async () => {
                          try {
                            await confirmar(async () => {
                              await productoService.eliminar(producto.id);
                              cargarProductos();
                            });
                          } catch (err) {
                            // El error ya se muestra en Swal desde `confirmar`.
                            // Solo logueamos en consola para debugging; no seteamos `setError`.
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

export default TablaProductos;
