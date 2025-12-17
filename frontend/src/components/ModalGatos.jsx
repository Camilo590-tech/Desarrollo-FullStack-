import { useEffect, useState } from "react";
import axios from "axios";

function ModalGatos() {
  const [facts, setFacts] = useState([]);
  const [mostrar, setMostrar] = useState(true);

  useEffect(() => {
    cargarFacts();
  }, []);

  const cargarFacts = async () => {
    try {
      const response = await axios.get(
        "https://meowfacts.herokuapp.com/?count=2"
      );
      setFacts(response.data.data);
    } catch (error) {
      console.error("Error cargando facts de gatos", error);
    }
  };

  if (!mostrar) return null;

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h2>🐱 Sabías que...</h2>

        <ul>
          {facts.map((fact, index) => (
            <li key={index}>{fact}</li>
          ))}
        </ul>

        <button onClick={() => setMostrar(false)}>Cerrar</button>
      </div>
    </div>
  );
}

export default ModalGatos;

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0,0,0,0.5)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000
};

const modalStyle = {
  backgroundColor: "#fff",
  padding: "20px",
  borderRadius: "8px",
  width: "400px",
  textAlign: "center"
};
