package com.example.testapp.service;

import com.example.testapp.dto.ProductCreateDto;
import com.example.testapp.dto.ProductResponseDto;
import com.example.testapp.mapper.ProductMapper;
import com.example.testapp.model.Product;
import com.example.testapp.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final ProductMapper productMapper;

    @Override
    public List<ProductResponseDto> findAll() {
        return productMapper.toDtoList(productRepository.findAll());
    }

    @Override
    public ProductResponseDto findById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
        return productMapper.toDto(product);
    }

    @Override
    public ProductResponseDto create(ProductCreateDto dto) {
        Product product = productMapper.toEntity(dto);
        return productMapper.toDto(productRepository.save(product));
    }

    @Override
    public ProductResponseDto update(Long id, ProductCreateDto dto) {
        Product existing = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
        productMapper.updateEntity(dto, existing);
        return productMapper.toDto(productRepository.save(existing));
    }

    @Override
    public void delete(Long id) {
        Product existing = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
        productRepository.delete(existing);
    }
}
