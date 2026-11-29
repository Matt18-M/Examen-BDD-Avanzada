import { useEffect, useState } from 'react';
import type { DocumentData, QueryDocumentSnapshot } from 'firebase/firestore';

import { obtenerProductosPaginados, type Producto } from '../services/productoService';

const ProductoPaginado = () => {
    const [productos, setProductos] = useState<Producto[]>([]);
    const [pagina, setPagina] = useState(0);

    const [cursores, setCursores] = useState<
        (QueryDocumentSnapshot<DocumentData> | null)[]
    >([null]);

    const [ultimoDocumento, setUltimoDocumento] =
        useState<QueryDocumentSnapshot<DocumentData>>();

    useEffect(() => {
        const cargarPagina = async () => {
            try {
                const resultado = await obtenerProductosPaginados(
                    cursores[pagina] ?? undefined
                );

                setProductos(resultado.productos);
                setUltimoDocumento(resultado.ultimoDocumento);
            } catch (error) {
                console.error("Error al cargar productos:", error);
            }
        };

        cargarPagina();
    }, [pagina, cursores]);

    const siguiente = () => {
        if (productos.length === 5 && ultimoDocumento) {
            setCursores([...cursores, ultimoDocumento]);
            setPagina(pagina + 1);
        }
    };

    const anterior = () => {
        if (pagina > 0) {
            setPagina(pagina - 1);
        }
    };

    return (
        <div className="lista-productos">
            <h2>Productos paginados</h2>

            {productos.length === 0 ? (
                <p className="vacio">No hay productos en esta página.</p>
            ) : (
                <div className="productos-grid">
                    {productos.map((producto) => (
                        <div className="producto-card" key={producto.id}>
                            <h3>{producto.nombre}</h3>
                            <p><strong>Precio:</strong> ${producto.precio.toFixed(2)}</p>
                            <p><strong>Stock:</strong> {producto.stock}</p>
                            <p><strong>Categoría:</strong> {producto.categoria}</p>
                        </div>
                    ))}
                </div>
            )}

            <div className="acciones">
                <button onClick={anterior} disabled={pagina === 0}>
                    Anterior
                </button>

                <span>Página {pagina + 1}</span>

                <button
                    onClick={siguiente}
                    disabled={productos.length < 5}
                >
                    Siguiente
                </button>
            </div>
        </div>
    );
};

export default ProductoPaginado;