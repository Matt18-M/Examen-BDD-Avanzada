
import { useState } from 'react';
import type { SyntheticEvent } from 'react';
import { actualizarProducto, crearProducto, type Producto } from '../services/productoService';

interface Props {
    productoEditar: Producto | null;
    onGuardar: () => void;
}

export const ProductoForm = ({ productoEditar, onGuardar }: Props) => {

    const [nombre, setNombre] = useState(productoEditar?.nombre ?? "");
    const [precio, setPrecio] = useState(productoEditar?.precio.toString() ?? "");
    const [stock, setStock] = useState(productoEditar?.stock.toString() ?? "");
    const [categoria, setCategoria] = useState(productoEditar?.categoria ?? "");
    const [proveedorNombre, setProveedorNombre] = useState(productoEditar?.proveedor?.nombre ?? "");
    const [proveedorCiudad, setProveedorCiudad] = useState(productoEditar?.proveedor?.ciudad ?? "");
    
    const guardarProducto = async (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            if (productoEditar) {
                await actualizarProducto(
                productoEditar.id,
                nombre,
                categoria,
                Number(precio),
                Number(stock),
                {
                    nombre: proveedorNombre,
                    ciudad: proveedorCiudad
                }
            );
            } else {
                await crearProducto(
                    nombre,
                    categoria,
                    Number(precio),
                    Number(stock),
                    {
                        nombre: proveedorNombre,
                        ciudad: proveedorCiudad
                    }
                );

                setNombre("");
                setPrecio("");
                setStock("");
                setCategoria("");
                setProveedorNombre("");
                setProveedorCiudad("");
            }

            onGuardar();

        } catch (error) {
            console.error("Error al guardar el producto:", error);
        }
    };

    return (
        <div className="formulario">
            <h2>{productoEditar ? "Editar Producto" : "Formulario de Productos"}</h2>

            <form onSubmit={guardarProducto}>

                <label htmlFor="nombre">Nombre:</label>
                <input
                    type="text"
                    id="nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    required
                />

                <label htmlFor="precio">Precio:</label>
                <input
                    type="number"
                    id="precio"
                    value={precio}
                    onChange={(e) => setPrecio(e.target.value)}
                    required
                />

                <label htmlFor="stock">Stock:</label>
                <input
                    type="number"
                    id="stock"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    required
                />

                <label htmlFor="categoria">Categoría:</label>
                <input
                    type="text"
                    id="categoria"
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value)}
                    required
                />

                <label htmlFor="proveedorNombre">Nombre del proveedor:</label>
                    <input
                        type="text"
                        id="proveedorNombre"
                        value={proveedorNombre}
                        onChange={(e) => setProveedorNombre(e.target.value)}
                        required
                    />

                    <label htmlFor="proveedorCiudad">Ciudad del proveedor:</label>
                    <input
                        type="text"
                        id="proveedorCiudad"
                        value={proveedorCiudad}
                        onChange={(e) => setProveedorCiudad(e.target.value)}
                        required
                    />

                <button type="submit">
                    {productoEditar ? "Actualizar Producto" : "Agregar Producto"}
                </button>

                {productoEditar && (
                    <button
                        type="button"
                        className="btn-cancelar"
                        onClick={onGuardar}
                    >
                        Cancelar edición
                    </button>
                )}

            </form>
        </div>
    );
};

export default ProductoForm;
