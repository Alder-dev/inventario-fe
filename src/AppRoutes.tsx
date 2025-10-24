import { Routes, Route, Navigate } from "react-router";
import IndiceProductos from "./features/productos/components/IndiceProductos";
import CrearProducto from "./features/productos/components/crearProducto";
import EditarProducto from "./features/productos/components/editarProducto";
import IndiceCategorias from "./features/categorias/components/indiceCategorias";
import CrearCategoria from "./features/categorias/components/CrearCategoria";
import EditarCategoria from "./features/categorias/components/EditarCategoria";


export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/productos" replace />} />
            
            <Route path="/productos/crear" element={<CrearProducto />} />
            <Route path="/productos/editar/:id" element={<EditarProducto />} />
            <Route path="/productos" element={<IndiceProductos />} />

            <Route path="/categorias/crear" element={<CrearCategoria />} />
            <Route path="/categorias/:id" element={<EditarCategoria />} />
            <Route path="/categorias" element={<IndiceCategorias />} />

            <Route path="*" element={<div>404 No encontrado</div>} />
        </Routes>
    )
}