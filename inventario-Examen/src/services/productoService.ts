import { db } from '../firabase';
import { collection, addDoc, getDocs, updateDoc, doc, deleteDoc, where, orderBy, query , onSnapshot, limit, startAfter, QueryDocumentSnapshot, type DocumentData} from 'firebase/firestore';

export interface Proveedor {
    nombre: string;
    ciudad: string;
}

export interface Producto {
    id: string;
    nombre: string;
    categoria: string;
    precio: number;
    stock: number;
    proveedor?: Proveedor;
}

export const crearProducto = async (
    nombre: string,
    categoria: string,
    precio: number,
    stock: number,
    proveedor: Proveedor
) => {
    try {
        const docRef = await addDoc(collection(db, "productos"), {
            nombre,
            categoria,
            precio,
            stock,
            proveedor
        });

        console.log("Producto creado:", docRef.id);
        return docRef.id;

    } catch (error) {
        console.error("Error al crear producto:", error);
        throw error;
    }
};

export const obtenerProductos = async (): Promise<Producto[]> => {

        const querySnapshot = await getDocs(collection(db, "productos"));

        const productos = querySnapshot.docs.map((documento) => ({
            id: documento.id,
            ...documento.data()
        })) as Producto[];

        return productos;
};

export const actualizarProducto = async (
    id: string,
    nombre: string,
    categoria: string,
    precio: number,
    stock: number,
    proveedor: Proveedor
) => {
    const productoRef = doc(db, "productos", id);

    await updateDoc(productoRef, {
        nombre,
        categoria,
        precio,
        stock,
        proveedor
    });
};

export const eliminarProducto = async (id: string) => {

    const productoRef = doc(db, "productos", id);
    await deleteDoc(productoRef);

};

export const obtenerProductosTecnologia = async (): Promise<Producto[]> => {
    const consulta = query(
        collection(db, "productos"),
        where("categoria", "==", "Tecnologia"),
        where("stock", ">", 0),
        orderBy("stock", "asc")
    );

    const resultado = await getDocs(consulta);

    return resultado.docs.map((documento) => ({
        id: documento.id,
        ...documento.data()
    })) as Producto[];
};

export const escucharProductos = (
    callback: (productos: Producto[]) => void
) => {
    return onSnapshot(collection(db, "productos"), (snapshot) => {
        const productos = snapshot.docs.map((documento) => ({
            id: documento.id,
            ...documento.data()
        })) as Producto[];

        callback(productos);
    });
};

export const obtenerProductosPaginados = async (
    cursor?: QueryDocumentSnapshot<DocumentData>
) => {
    let consulta = query(
        collection(db, "productos"),
        orderBy("nombre", "asc"),
        limit(5)
    );

    if (cursor) {
        consulta = query(
            collection(db, "productos"),
            orderBy("nombre", "asc"),
            startAfter(cursor),
            limit(5)
        );
    }

    const resultado = await getDocs(consulta);

    const productos = resultado.docs.map((documento) => ({
        id: documento.id,
        ...documento.data()
    })) as Producto[];

    const ultimoDocumento = resultado.docs.length > 0
        ? resultado.docs[resultado.docs.length - 1]
        : undefined;

    return {
        productos,
        ultimoDocumento
    };
};