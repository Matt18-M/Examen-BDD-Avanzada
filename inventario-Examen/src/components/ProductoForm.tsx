import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firabase";

function ProductoForm() {

    const [nombre, setNombre] = useState("");
    const [categoria, setCategoria] = useState("");
    const [precio, setPrecio] = useState("");
    const [stock, setStock] = useState("");

    const guardarProducto = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!nombre.trim()) {
            alert("Ingrese el nombre del producto");
            return;
        }

        if (Number(precio) < 0 || Number(stock) < 0 ||
            precio === "" || stock === "") {
            alert("El precio y el stock no pueden ser negativos ni estar vacíos");
            return;
        }

        try {
            await addDoc(collection(db, "productos"), {
                nombre: nombre.trim(),
                categoria,
                precio: Number(precio),
                stock: Number(stock)
            });

            alert("Producto registrado correctamente");

            setNombre("");
            setCategoria("");
            setPrecio("");
            setStock("");

        } catch (error) {
            console.error("Error al registrar:", error);
            alert("Error al registrar el producto");
        }
    };

    return (
        <form onSubmit={guardarProducto}>
            <h2>Registro de productos</h2>

            <label>Nombre:</label>
            <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Nombre del producto"
            />

            <label>Categoría:</label>
            <input
                type="text"
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
                placeholder="Categoría"
            />

            <label>Precio:</label>
            <input
                type="number"
                min="0"
                step="0.01"
                value={precio}
                onChange={(e) => setPrecio(e.target.value)}
            />

            <label>Stock:</label>
            <input
                type="number"
                min="0"
                step="1"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
            />

            <button type="submit">Registrar producto</button>
        </form>
    );
}

export default ProductoForm;