import React, { useState } from 'react';
import { AutoComplete } from 'antd';

const MAX_LENGTH_RESULT = 50;

export default function InputSearchByCode({ products, onClear, onSelect, defaultValue }) {
  const [searchProducts, setSearchProducts] = useState([]);
  const [value, setValue] = useState(defaultValue || '');

  function onSearchProduct(searchText) {
    setValue(searchText);
    
    if (Array.isArray(products)) {
      if (searchText) {
        const result = products.filter(product =>
          product.barcode?.toLowerCase().startsWith(searchText.toLowerCase())
        ).slice(0, MAX_LENGTH_RESULT);

        setSearchProducts(result);
      } else {
        setSearchProducts([]);
        if (typeof onClear === 'function') {
          onClear();
        }
      }
    }
  }

  function onSelectProduct(productId) {
    const selectedProduct = products.find(product => product.id === productId);
    if (selectedProduct) {
      setValue(selectedProduct.barcode);
    }
    
    if (typeof onSelect === 'function') {
      onSelect(productId);
    }
  }

  const options = searchProducts.map(product => ({
    value: product.id,
    label: (
      <div>
        <i>{product.barcode}</i> - {product.name}
      </div>
    ),
  }));

  return (
    <AutoComplete
      size="default"
      allowClear
      style={{ width: '100%' }}
      value={value}
      options={options}
      onSelect={onSelectProduct}
      onSearch={onSearchProduct}
      onChange={setValue}
      placeholder="Código de Barras"
    />
  );
}