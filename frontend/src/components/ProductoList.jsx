import { useEffect, useState } from "react";
import { obtenerProductos, eliminarProducto } from "../services/productoService";
import ProductoForm from "./ProductoForm";

function ProductoList() {
  const [productos, setProductos] = useState([]);
  const [productoEditado, setProductoEditado] = useState(null);

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    const response = await obtenerProductos();
    setProductos(response.data);
  };

  const borrarProducto = async (id) => {
    await eliminarProducto(id);
    cargarProductos();
  };

  const seleccionarProductoParaEditar = (producto) => {
    setProductoEditado(producto);
  };

  return (
    <div>
      <h2>Lista de Productos</h2>

      <ProductoForm
        productoEditado={productoEditado}
        onProductoCreado={cargarProductos}
        onProductoEditado={cargarProductos}
      />

      <ul>
        {productos.map((p) => (
          <li key={p.id}>
            <strong>{p.nombre}</strong> – ${p.precio} (stock: {p.cantidadStock})
            <button onClick={() => seleccionarProductoParaEditar(p)}>Editar</button>
            <button onClick={() => borrarProducto(p.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductoList;
