/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { categoriaService } from "../../../api/services/categoriaService";
import Boton from "../../../components/Boton";

interface FormularioCategoriaProps {
  categoriaId?: number;
}

function FormularioCategoria({ categoriaId }: FormularioCategoriaProps) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: "",
  });

  useEffect(() => {
    if (categoriaId) {
      cargarCategoria(categoriaId);
    }
  }, [categoriaId]);

  const cargarCategoria = async (id: number) => {
    try {
      const categoria = await categoriaService.obtenerPorId(id);
      setFormData({
        nombre: categoria.nombre,
        descripcion: categoria.descripcion ?? "",
      });
    } catch (err) {
      console.error("Error al cargar categoría:", err);
      setError("Error al cargar la categoría");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!formData.nombre.trim()) {
      setError("El nombre es obligatorio");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      if (categoriaId) {
        await categoriaService.actualizar(categoriaId, {
          nombre: formData.nombre,
          descripcion: formData.descripcion || undefined,
        });
      } else {
        await categoriaService.crear({
          nombre: formData.nombre,
          descripcion: formData.descripcion || undefined,
        });
      }

      navigate("/categorias");
    } catch (err: any) {
      console.error("Error al guardar categoría:", err);
      setError(err.response?.data?.message || "Error al guardar la categoría");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelar = () => navigate("/categorias");

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card fs-5 fw-semibold text-bg-light">
            <div className="card-header">
              <h3>{categoriaId ? "Editar Categoría" : "Crear Nueva Categoría"}</h3>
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

                <div className="mb-3">
                  <label htmlFor="descripcion" className="form-label">
                    Descripción
                  </label>
                  <textarea
                    className="form-control"
                    id="descripcion"
                    name="descripcion"
                    value={formData.descripcion}
                    onChange={handleChange}
                    rows={3}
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
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Guardando...
                      </>
                    ) : categoriaId ? (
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

export default FormularioCategoria;
