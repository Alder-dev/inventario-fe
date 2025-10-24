import { useParams } from "react-router";
import FormularioProducto from "./formularioProducto";

export default function EditarProducto() {
    const params = useParams();

    const id = params.id ? parseInt(params.id) : undefined;

    return (
        <>
            <p className="fs-4 fw-semibold">Editar Producto</p>
            <FormularioProducto productoId={id} />
        </>
    )
}