package com.example.testapp.mapper;

import com.example.testapp.dto.ProductCreateDto;
import com.example.testapp.dto.ProductResponseDto;
import com.example.testapp.model.Product;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;

import java.util.List;

@Mapper(componentModel = "spring")
public interface ProductMapper {

    ProductResponseDto toDto(Product product);

    List<ProductResponseDto> toDtoList(List<Product> products);

    Product toEntity(ProductCreateDto dto);

    void updateEntity(ProductCreateDto dto, @MappingTarget Product product);
}
