import { useEffect, useState } from "react";
import axios from "axios";

function Footer() {
  const [fact, setFact] = useState("");

  useEffect(() => {
    cargarFact();
  }, []);

  const cargarFact = async () => {
    try {
      const response = await axios.get(
        "https://uselessfacts.jsph.pl/api/v2/facts/today"
      );
      setFact(response.data.text);
    } catch (error) {
      console.error("Error cargando dato inútil", error);
    }
  };

  return (
    <footer style={footerStyle}>
      <h4>📌 Dato inútil del día</h4>
      <p>{fact}</p>
    </footer>
  );
}

export default Footer;

const footerStyle = {
  marginTop: "40px",
  padding: "15px",
  backgroundColor: "#f2f2f2",
  textAlign: "center",
  borderTop: "1px solid #ccc"
};
