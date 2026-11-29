
import { useState, useEffect } from 'react';
import { obtenerProductos, eliminarProducto, obtenerProductosTecnologia, type Producto } from '../services/productoService';

interface Props {
    onEditar: (producto: Producto) => void;
    actualizarLista: number;
}

export const ProductoList = ({ onEditar, actualizarLista }: Props) => {

    const [productos, setProductos] = useState<Producto[]>([]);

    const cargarProductos = async () => {
        try {
            const datos = await obtenerProductos();
            setProductos(datos);
        } catch (error) {
            console.error("Error al obtener productos:", error);
        }
    };

    const filtrarTecnologia = async () => {
    try {
        const datos = await obtenerProductosTecnologia();
        setProductos(datos);
    } catch (error) {
        console.error("Error al consultar Tecnología:", error);
    }
};

    useEffect(() => {
        let activo = true;

        obtenerProductos()
            .then((datos) => {
                if (activo) setProductos(datos);
            })
            .catch((error) => {
                console.error("Error al obtener productos:", error);
            });

        return () => {
            activo = false;
        };
    }, [actualizarLista]);

    const handleEliminar = async (id: string) => {
        try {
            await eliminarProducto(id);
            cargarProductos();
        } catch (error) {
            console.error("Error al eliminar el producto:", error);
        }
    };

    return (
        <div className="lista-productos">
            <h2>Lista de Productos</h2>

            <div className="acciones">
                <button onClick={filtrarTecnologia}>
                            Tecnología disponible
                    </button>

                    <button onClick={cargarProductos}>
                            Mostrar todos
                    </button>
            </div>

            {productos.length === 0 ? (
                <p className="vacio">No hay productos registrados.</p>
            ) : (
                <div className="productos-grid">
                    {productos.map((producto) => (
                        <div className="producto-card" key={producto.id}>
                            <h3>{producto.nombre}</h3>

                            <p><strong>Precio:</strong> ${producto.precio.toFixed(2)}</p>
                            <p><strong>Stock:</strong> {producto.stock}</p>
                            <p><strong>Categoría:</strong> {producto.categoria}</p>

                            {producto.proveedor && (
                                <>
                                    <p><strong>Proveedor:</strong> {producto.proveedor.nombre}</p>
                                    <p><strong>Ciudad:</strong> {producto.proveedor.ciudad}</p>
                                </>
                            )}

                            <div className="acciones">
                                <button onClick={() => onEditar(producto)}>
                                    Editar
                                </button>

                                <button
                                    className="btn-eliminar"
                                    onClick={() => handleEliminar(producto.id)}
                                >
                                    Eliminar
                                </button>
                            </div>

                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProductoList;
