import { useState, useEffect } from "react";
import { crearProducto, editarProducto } from "../services/productoService";

function ProductoForm({ productoEditado, onProductoCreado, onProductoEditado }) {
  const [producto, setProducto] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    cantidadStock: ""
  });

  useEffect(() => {
    if (productoEditado) {
      setProducto({
        ...productoEditado
      });
    }
  }, [productoEditado]);

  const handleChange = (e) => {
    setProducto({
      ...producto,
      [e.target.name]: e.target.value
    });
  };

  const guardarProducto = async () => {
    if (producto.id) {
      // Editar producto
      await editarProducto(producto.id, {
        ...producto,
        precio: parseFloat(producto.precio),
        cantidadStock: parseInt(producto.cantidadStock)
      });
      onProductoEditado();
    } else {
      // Crear producto
      await crearProducto({
        ...producto,
        precio: parseFloat(producto.precio),
        cantidadStock: parseInt(producto.cantidadStock)
      });
      onProductoCreado();
    }

    setProducto({
      nombre: "",
      descripcion: "",
      precio: "",
      cantidadStock: ""
    });
  };

  return (
    <div>
      <h3>{producto.id ? "Editar Producto" : "Agregar Producto"}</h3>

      <input
        name="nombre"
        placeholder="Nombre"
        value={producto.nombre}
        onChange={handleChange}
      />
      <input
        name="descripcion"
        placeholder="Descripción"
        value={producto.descripcion}
        onChange={handleChange}
      />
      <input
        name="precio"
        type="number"
        placeholder="Precio"
        value={producto.precio}
        onChange={handleChange}
      />
      <input
        name="cantidadStock"
        type="number"
        placeholder="Stock"
        value={producto.cantidadStock}
        onChange={handleChange}
      />

      <button onClick={guardarProducto}>
        {producto.id ? "Actualizar" : "Guardar"}
      </button>
    </div>
  );
}

export default ProductoForm;
