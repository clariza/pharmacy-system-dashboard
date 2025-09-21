import React, { useState, useEffect, useContext } from 'react';
import { AutoComplete } from 'antd';
import BuyContext from './../buy-products-context';

const MAX_LENGTH_RESULT = 20;

export default function InputSearchByName({ products, record }) {
  const [searchProducts, setSearchProducts] = useState([]);
  const [selectedValue, setSelectedValue] = useState(undefined);
  const { addProductSelectedById, clearProductSelectedById } = useContext(BuyContext);

  useEffect(() => {
    if (record) {
      setSelectedValue(record.name);
    }
  }, [record]);

  function onSearchProduct(searchText) {
    if (Array.isArray(products)) {
      if (searchText) {
        const result = products
          .filter(product => 
            product.name?.toLowerCase().startsWith(searchText.toLowerCase())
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
    label: product.name,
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
      placeholder="NOMBRE ITEM"
    />
  );
}