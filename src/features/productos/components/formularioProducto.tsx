import { useState, useEffect, type FormEvent } from "react";
import { categoriaService } from "../../../api/services/categoriaService";
import { NavLink, useNavigate } from "react-router";
import { productoService } from "../../../api/services/productoServices";
import type { Categoria, CrearProductoDto } from "../models/producto";
import Boton from "../../../components/Boton";

interface FormularioProductoProps {
  productoId?: number;
}

function FormularioProducto({ productoId }: FormularioProductoProps) {
  const navigate = useNavigate();
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    nombre: "",
    precio: "",
    valor: "",
    stock: "",
    categoriaId: "",
  });

  useEffect(() => {
    cargarCategorias();
    if (productoId) {
      cargarProducto(productoId);
    }
  }, [productoId]);

  const cargarCategorias = async () => {
    try {
      const data = await categoriaService.obtenerTodos();
      setCategorias(data);
    } catch (err) {
      console.error("Error al cargar categorías:", err);
      setError("Error al cargar las categorías");
    }
  };

  const cargarProducto = async (id: number) => {
    try {
      const producto = await productoService.obtenerPorId(id);

      setFormData({
        nombre: producto.nombre,
        precio: String(producto.precio),
        valor: String(producto.valor),
        stock: String(producto.stock),
        categoriaId: String(producto.categoriaId),
      });
    } catch (err) {
      console.error("Error al cargar producto:", err);
      setError("Error al cargar el producto");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const productoData: CrearProductoDto = {
      nombre: formData.nombre,
      precio: Number(formData.precio),
      valor: Number(formData.valor),
      stock: Number(formData.stock),
      categoriaId: Number(formData.categoriaId),
    };

    if (
      !productoData.nombre ||
      !productoData.categoriaId ||
      productoData.categoriaId === 0
    ) {
      setError("Por favor completa todos los campos obligatorios");
      return;
    }

    if (
      productoData.precio <= 0 ||
      productoData.valor <= 0 ||
      productoData.stock < 0
    ) {
      setError("Los valores numéricos deben ser válidos");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      if (productoId) {
        await productoService.actualizar(productoId, productoData);
      } else {
        await productoService.crear(productoData);
      }

      navigate("/productos");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      console.error("Error al guardar:", err);
      setError(err.response?.data?.message || "Error al guardar el producto");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelar = () => {
    navigate("/productos");
  };

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card fs-5 fw-semibold text-bg-light">
            <div className="card-header">
              <h3>{productoId ? "Editar Producto" : "Crear Nuevo Producto"}</h3>
            </div>
            <div className="card-body">
              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="nombre" className="form-label">
                    Nombre <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    autoComplete="off"
                  />
                </div>

                <div className="mb-2">
                  <label htmlFor="categoriaId" className="form-label">
                    Categoría <span className="text-danger">*</span>
                  </label>
                  <select
                    className="form-select fs-5"
                    id="categoriaId"
                    name="categoriaId"
                    value={formData.categoriaId}
                    onChange={handleChange}
                    required
                  >
                    <option value="0">Selecciona una categoría</option>
                    {categorias.map((categoria) => (
                      <option key={categoria.id} value={categoria.id}>
                        {categoria.nombre}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <NavLink className="default-button form-control" style={{ width: "25%"}} to="/categorias/crear">
                    Nueva Categoría +
                  </NavLink>
                </div>

                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label htmlFor="precio" className="form-label">
                        Precio <span className="text-danger">*</span>
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        id="precio"
                        name="precio"
                        value={formData.precio}
                        onChange={handleChange}
                        min="0"
                        step="0.01"
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="mb-3">
                      <label htmlFor="valor" className="form-label">
                        Valor <span className="text-danger">*</span>
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        id="valor"
                        name="valor"
                        value={formData.valor}
                        onChange={handleChange}
                        min="0"
                        step="0.01"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="stock" className="form-label">
                    Stock <span className="text-danger">*</span>
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    id="stock"
                    name="stock"
                    value={formData.stock}
                    onChange={handleChange}
                    min="0"
                    required
                  />
                </div>

                <div className="d-flex justify-content-end gap-2">
                  <Boton
                    type="button"
                    className="default-button-secondary"
                    onClick={handleCancelar}
                    disabled={loading}
                  >
                    Cancelar
                  </Boton>
                  <Boton type="submit" disabled={loading}>
                    {loading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                          aria-hidden="true"
                        ></span>
                        Guardando...
                      </>
                    ) : productoId ? (
                      "Actualizar"
                    ) : (
                      "Crear"
                    )}
                  </Boton>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FormularioProducto;
