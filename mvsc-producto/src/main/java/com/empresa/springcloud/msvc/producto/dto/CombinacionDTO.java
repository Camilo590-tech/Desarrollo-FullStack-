package com.empresa.springcloud.msvc.producto.dto;

import java.math.BigDecimal;
import java.util.List;

public class CombinacionDTO {

    private List<String> productos;
    private BigDecimal total;

    public CombinacionDTO(List<String> productos, BigDecimal total) {
        this.productos = productos;
        this.total = total;
    }

    public List<String> getProductos() {
        return productos;
    }

    public BigDecimal getTotal() {
        return total;
    } 

}
