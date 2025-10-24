/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import Swal from "sweetalert2";

export default async function confirmar(
    onConfirm: () => Promise<any> | void,
    titulo: string = "¿Desea eliminar el registro?",
    txtBotonSi: string = "Eliminar",
) {
    const result = await Swal.fire({
        title: titulo,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#242424",
        cancelButtonColor: "#7e7e7e",
        confirmButtonText: txtBotonSi,
        cancelButtonText: "Cancelar",
        draggable: true,
    });

    if (result.isConfirmed) {
        try {
            const maybePromise = onConfirm();
            if (maybePromise instanceof Promise) {
                await maybePromise;
            }

            await Swal.fire("Eliminado!", "El registro ha sido eliminado.", "success");
        } catch (error: unknown) {
            let mensaje = "Ocurrió un error al eliminar el registro";
            try {
                const anyErr = error as any;
                if (anyErr?.response?.data?.message) {
                    mensaje = anyErr.response.data.message;
                } else if (anyErr?.message) {
                    mensaje = anyErr.message;
                } else if (anyErr?.response?.data) {
                    mensaje = String(anyErr.response.data);
                }
            } catch (e) {
                // fallback silencioso
            }

                    await Swal.fire("Error", mensaje, "error");
                    throw error;
        }
    }
}