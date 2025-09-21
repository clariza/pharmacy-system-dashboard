import React, { useState } from "react";
import { AutoComplete } from "antd";

const MAX_LENGTH_RESULT = 50;

export default function InputSearchByCode({
  products,
  record,
  defaultValue,
  addProduct,
  clearProduct,
}) {
  const [searchProducts, setSearchProducts] = useState([]);

  function onSearchProduct(searchText) {
    if (Array.isArray(products)) {
      if (searchText !== "" && searchText !== undefined) {
        const result = products.filter(
          (product) =>
            product.barcode &&
            typeof product.barcode === "string" &&
            product.barcode
              .toLowerCase()
              .startsWith(searchText.toLowerCase())
        );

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
    value: product.id, // lo que recibe onSelect
    label: (
      <div key={product.id}>
        <i>{product.barcode}</i> - {product.name}
      </div>
    ),
    text: product.barcode, // si quieres seguir usando "optionLabelProp"
  }));

  return (
    <AutoComplete
      allowClear
      defaultValue={defaultValue}
      style={{ width: "100%" }}
      options={options}
      onSelect={onSelectProduct}
      onSearch={onSearchProduct}
      placeholder="CODIGO ITEM"
      optionLabelProp="text"
    />
  );
}
