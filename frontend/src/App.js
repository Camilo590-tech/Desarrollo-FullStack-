
import './App.css';

import Inventario from "./components/Inventario";
import ProductoForm from "./components/ProductoForm";
import ProductoList from "./components/ProductoList";
import Combinaciones from "./components/Combinaciones";
import ModalGatos from "./components/ModalGatos";
import Footer from "./components/Footer";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <ModalGatos />

      <h1>Inventario de Productos</h1>
      <Inventario />
      <ProductoForm />
      <ProductoList />
      <Combinaciones />

       <Footer />
    </div>
  );
}

export default App;
