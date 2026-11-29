import { useState } from 'react';
import ProductoForm from './components/ProductoForm';
import ProductoList from './components/ProdutoList';
import type { Producto } from './services/productoService';
import ProductoPaginado from './components/ProductoPaginado';

import './App.css';

function App() {
    const [productoEditar, setProductoEditar] = useState<Producto | null>(null);
    const [actualizarLista, setActualizarLista] = useState(0);

    const guardarCambios = () => {
        setProductoEditar(null);
        setActualizarLista((valor) => valor + 1);
    };

    return (
        <div className="container">
            <ProductoForm
                key={productoEditar?.id ?? "nuevo"}
                productoEditar={productoEditar}
                onGuardar={guardarCambios}
            />

            <ProductoList
                onEditar={setProductoEditar}
                actualizarLista={actualizarLista}
            />

            <ProductoPaginado />
        </div>
    );
}

export default App;
