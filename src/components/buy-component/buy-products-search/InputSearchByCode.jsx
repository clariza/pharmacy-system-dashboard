import React, { useState, useEffect, useContext } from 'react';
import { AutoComplete } from 'antd';
import BuyContext from './../buy-products-context';

const MAX_LENGTH_RESULT = 50;

export default function InputSearchByCode({ products, record }) {
  const [searchProducts, setSearchProducts] = useState([]);
  const [selectedValue, setSelectedValue] = useState(undefined);
  const { addProductSelectedById, clearProductSelectedById } = useContext(BuyContext);

  useEffect(() => {
    if (record) {
      setSelectedValue(record.barcode ? String(record.barcode) : '');
    }
  }, [record]);

  function onSearchProduct(searchText) {
    if (Array.isArray(products)) {
      if (searchText) {
        const result = products
          .filter(product => 
            product.barcode?.toLowerCase().startsWith(searchText.toLowerCase())
          )
          .slice(0, MAX_LENGTH_RESULT);

        setSearchProducts(result);
      } else {
        clearProductSelectedById(record.key);
        setSearchProducts([]);
      }
    }
  }

  function onSelectProduct(productId) {
    addProductSelectedById(record.key, productId);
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
      value={selectedValue}
      style={{ width: '100%' }}
      options={options}
      onSelect={onSelectProduct}
      onSearch={onSearchProduct}
      onChange={setSelectedValue}
      placeholder="CODIGO ITEM"
    />
  );
}