import { useState, useDeferredValue, useTransition, useMemo } from 'react';
import { AutoComplete } from 'antd';

const { Option } = AutoComplete;
const MAX_LENGTH_RESULT = 50;

export default function InputSearchByName({ products, onClear, onSelect, defaultValue }) {
  const [searchText, setSearchText] = useState('');
  const [isPending, startTransition] = useTransition();
  const deferredSearchText = useDeferredValue(searchText);
  
  const searchProducts = useMemo(() => {
    if (!deferredSearchText || !Array.isArray(products)) {
      return [];
    }

    const result = products.filter(product => 
      product?.name?.toLowerCase().startsWith(deferredSearchText.toLowerCase())
    );

    return result.length > MAX_LENGTH_RESULT ? result.slice(0, MAX_LENGTH_RESULT) : result;
  }, [deferredSearchText, products]);

  function handleSearch(searchText) {
    startTransition(() => {
      setSearchText(searchText);
      if (!searchText && typeof onClear === 'function') {
        onClear();
      }
    });
  }

  function handleSelect(productId) {
    if (typeof onSelect === 'function') {
      onSelect(productId);
    }
  }

  function renderOption(product) {
    return (
      <Option key={product.id} value={product.id} text={product.barcode}>
        <i>{product.barcode}</i> - {product.name}
      </Option>
    );
  }

  return (
    <AutoComplete
      size="default"
      allowClear
      style={{ width: '100%' }}
      defaultValue={defaultValue}
      options={searchProducts.map(renderOption)}
      onSelect={handleSelect}
      onSearch={handleSearch}
      placeholder="Nombre Item"
      optionLabelProp="text"
      loading={isPending}
    />
  );
}