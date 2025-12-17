package com.empresa.springcloud.msvc.producto.services;

import java.util.List;
import java.util.Optional;

import com.empresa.springcloud.msvc.producto.entity.producto;

public interface ProductoService {

    public List<producto> findAll();
    public Optional<producto> findById(int id);
    public producto save(producto producto);
    public void deleteById(int id);

}
