package com.empresa.springcloud.msvc.producto.repository;

import java.math.BigDecimal;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;

import com.empresa.springcloud.msvc.producto.entity.producto;

public interface ProductoRepository extends CrudRepository<producto,Integer>{

    @Query("SELECT SUM(p.precio * p.cantidadStock) FROM producto p")
    BigDecimal calcularValorTotalInventario();

}
