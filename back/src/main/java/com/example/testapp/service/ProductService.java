package com.example.testapp.service;

import com.example.testapp.dto.ProductCreateDto;
import com.example.testapp.dto.ProductResponseDto;

import java.util.List;

public interface ProductService {

    List<ProductResponseDto> findAll();

    ProductResponseDto findById(Long id);

    ProductResponseDto create(ProductCreateDto dto);

    ProductResponseDto update(Long id, ProductCreateDto dto);

    void delete(Long id);
}
