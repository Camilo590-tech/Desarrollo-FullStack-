package com.empresa.springcloud.msvc.producto.services;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.empresa.springcloud.msvc.producto.dto.CombinacionDTO;
import com.empresa.springcloud.msvc.producto.entity.producto;
import com.empresa.springcloud.msvc.producto.repository.ProductoRepository;

@Service
public class ProductoServiceImpl implements ProductoService{

    final private ProductoRepository productoRepository;

    public ProductoServiceImpl(ProductoRepository productoService) {
        this.productoRepository = productoService;
    }

    @Override
    @Transactional(readOnly = true)
    public List<producto> findAll() {
        return (List<producto>) productoRepository.findAll();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<producto> findById(int id) {
        return productoRepository.findById(id);
    }

    @Override
    @Transactional
    public producto save(producto producto) {
       return this.productoRepository.save(producto);
    }

    @Override
    @Transactional
    public void deleteById(int id) {
        productoRepository.deleteById(id);
    }

        public BigDecimal calcularValorTotalInventario() {
        return Optional.ofNullable(productoRepository.calcularValorTotalInventario())
                       .orElse(BigDecimal.ZERO);
    }

     public List<CombinacionDTO> obtenerCombinaciones(BigDecimal limite) {

        List<producto> productos = (List<producto>) productoRepository.findAll();
        List<CombinacionDTO> resultado = new ArrayList<>();

        int n = productos.size();

        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {

                BigDecimal suma = productos.get(i).getPrecio()
                        .add(productos.get(j).getPrecio());

                if (suma.compareTo(limite) <= 0) {
                    resultado.add(new CombinacionDTO(
                            List.of(
                                    productos.get(i).getNombre(),
                                    productos.get(j).getNombre()
                            ),
                            suma
                    ));
                }
            }
        }

        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                for (int k = j + 1; k < n; k++) {

                    BigDecimal suma = productos.get(i).getPrecio()
                            .add(productos.get(j).getPrecio())
                            .add(productos.get(k).getPrecio());

                    if (suma.compareTo(limite) <= 0) {
                        resultado.add(new CombinacionDTO(
                                List.of(
                                        productos.get(i).getNombre(),
                                        productos.get(j).getNombre(),
                                        productos.get(k).getNombre()
                                ),
                                suma
                        ));
                    }
                }
            }
        }

        resultado.sort((a, b) -> b.getTotal().compareTo(a.getTotal()));

        return resultado.stream()
                .limit(5)
                .toList();
    }
}
