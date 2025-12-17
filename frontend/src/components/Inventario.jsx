import { useEffect, useState } from "react";
import { obtenerTotalInventario, obtenerProductos } from "../services/productoService";

function Inventario() {
  const [total, setTotal] = useState(0);
  const [productoMayor, setProductoMayor] = useState(null);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    const totalResp = await obtenerTotalInventario();
    const productosResp = await obtenerProductos();

    setTotal(totalResp.data);

    const mayor = productosResp.data.reduce((max, p) =>
      (p.precio * p.cantidadStock) > (max.precio * max.cantidadStock) ? p : max
    );

    setProductoMayor(mayor);
  };

  return (
    <div>
      <h2>Inventario</h2>
      <p><strong>Valor total:</strong> ${total}</p>

      {productoMayor && (
        <p>
          <strong>Producto con mayor valor:</strong> {productoMayor.nombre}
        </p>
      )}
    </div>
  );
}

export default Inventario;
