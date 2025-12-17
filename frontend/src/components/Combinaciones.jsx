import { useState } from "react";
import { obtenerCombinaciones } from "../services/productoService";

function Combinaciones() {
  const [valor, setValor] = useState("");
  const [resultados, setResultados] = useState([]);
  const [error, setError] = useState("");

  const buscarCombinaciones = async () => {
    if (!valor || valor <= 0) {
      setError("Ingrese un valor válido");
      return;
    }

    try {
      const response = await obtenerCombinaciones(valor);
      setResultados(response.data);
      setError("");
    } catch (err) {
      setError("Error consultando combinaciones");
    }
  };

  return (
    <div>
      <h2>Combinaciones de productos</h2>

      <input
        type="number"
        placeholder="Valor máximo"
        value={valor}
        onChange={(e) => setValor(e.target.value)}
      />

      <button onClick={buscarCombinaciones}>
        Buscar
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {resultados.length === 0 && valor && !error && (
        <p>No hay combinaciones disponibles</p>
      )}

      <ul>
        {resultados.map((r, index) => (
          <li key={index}>
            {r.productos.join(" + ")} = ${r.total}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Combinaciones;
