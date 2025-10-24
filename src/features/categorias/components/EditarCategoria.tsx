import { useParams } from "react-router";
import FormularioCategoria from "./FormularioCategoria";

export default function EditarCategoria() {
  const params = useParams();
  const id = params.id ? Number(params.id) : undefined;

  return <FormularioCategoria categoriaId={id} />;
}
