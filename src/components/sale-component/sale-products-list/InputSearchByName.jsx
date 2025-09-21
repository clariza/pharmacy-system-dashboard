import React, { useState } from "react";
import { AutoComplete } from "antd";

const MAX_LENGTH_RESULT = 20;

export default function InputSearchByName({
  products,
  record,
  defaultValue,
  addProduct,
  clearProduct,
  criteria,
}) {
  const [searchProducts, setSearchProducts] = useState([]);

  function searchByCriteria(searchText) {
    if (criteria === "active") {
      return products.filter(
        (product) =>
          product.active &&
          typeof product.active === "string" &&
          product.active.toLowerCase().startsWith(searchText.toLowerCase())
      );
    }

    return products.filter(
      (product) =>
        product.name &&
        typeof product.name === "string" &&
        product.name.toLowerCase().startsWith(searchText.toLowerCase())
    );
  }

  function onSearchProduct(searchText) {
    if (Array.isArray(products)) {
      if (searchText !== "" && searchText !== undefined) {
        const result = searchByCriteria(searchText);

        if (result.length > MAX_LENGTH_RESULT) {
          setSearchProducts(result.slice(0, MAX_LENGTH_RESULT));
        } else {
          setSearchProducts(result);
        }
      } else {
        clearProduct(record.id);
      }
    }
  }

  function onSelectProduct(productId) {
    addProduct(record.id, productId, products);
  }

  // Generamos las opciones compatibles con AntD 5
  const options = searchProducts.map((product) => ({
    value: product.id, // lo que recibirá onSelect
    label: (
      <div key={product.id}>
        {product.name} {product.active ? `- ${product.active}` : ""}
      </div>
    ),
    text: product.name, // mantiene compatibilidad con optionLabelProp
  }));

  return (
    <AutoComplete
      allowClear
      defaultValue={defaultValue}
      style={{ width: "100%" }}
      options={options}
      onSelect={onSelectProduct}
      onSearch={onSearchProduct}
      placeholder="ITEM"
      optionLabelProp="text"
    />
  );
}
