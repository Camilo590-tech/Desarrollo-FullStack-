package com.empresa.springcloud.msvc.producto.controllers;

import org.springframework.web.bind.annotation.RestController;

import com.empresa.springcloud.msvc.producto.dto.CombinacionDTO;
import com.empresa.springcloud.msvc.producto.entity.producto;
import com.empresa.springcloud.msvc.producto.repository.ProductoRepository;
import com.empresa.springcloud.msvc.producto.services.ProductoService;
import com.empresa.springcloud.msvc.producto.services.ProductoServiceImpl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.math.BigDecimal;
import java.util.Optional;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;

@RestController
@RequestMapping("/productos")
@CrossOrigin(origins = "http://localhost:3000")
public class ProductoController {

    final private ProductoServiceImpl productoService;

    public ProductoController(ProductoServiceImpl productoService) {
        this.productoService = productoService;
    }

    @GetMapping
    public ResponseEntity<?> List() {
        return ResponseEntity.ok(this.productoService.findAll());
    }

    @PostMapping("/{id}")
    public ResponseEntity<?> details(@PathVariable int id) {
        Optional<producto> productOptional = this.productoService.findById(id);
        if (productOptional.isPresent()) {
            ResponseEntity.ok(productOptional.orElseThrow());
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<producto> create(@RequestBody producto producto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(productoService.save(producto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable int id, @RequestBody producto produc) {
        Optional<producto> productOptional = productoService.findById(id);
        if (productOptional.isPresent()) {
            producto productoDb = productOptional.orElseThrow();
            productoDb.setNombre(produc.getNombre());
            productoDb.setDescripcion(produc.getDescripcion());
            productoDb.setPrecio(produc.getPrecio());
            productoDb.setCantidadStock(produc.getCantidadStock());
            return ResponseEntity.status(HttpStatus.CREATED).body(productoService.save(productoDb));
        }

        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable int id) {
        Optional<producto> productOptional = productoService.findById(id);
        if (productOptional.isPresent()) {
            this.productoService.deleteById(id);
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.notFound().build();
    }

    @GetMapping("/inventario/total")
    public BigDecimal obtenerValorTotalInventario() {
        return productoService.calcularValorTotalInventario();
    }

    @GetMapping("/combinaciones")
    public java.util.List<CombinacionDTO> obtenerCombinaciones(@RequestParam BigDecimal valor) {
        return productoService.obtenerCombinaciones(valor);
    }

}
