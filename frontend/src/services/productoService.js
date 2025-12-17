import axios from "axios";

const API_URL = "http://localhost:8001";

export const obtenerProductos = () => {
  return axios.get(`${API_URL}/productos`);
};

export const obtenerTotalInventario = () => {
  return axios.get(`${API_URL}/productos/inventario/total`);
};

export const obtenerCombinaciones = (valor) => {
  return axios.get(`${API_URL}/productos/combinaciones`, {
    params: { valor }
  });
};

export const crearProducto = (producto) => {
  return axios.post(`${API_URL}/productos`, producto);
};

export const eliminarProducto = (id) => {
  return axios.delete(`${API_URL}/productos/${id}`);
};

export const editarProducto = (id, producto) => {
  return axios.put(`${API_URL}/productos/${id}`, producto);
};

