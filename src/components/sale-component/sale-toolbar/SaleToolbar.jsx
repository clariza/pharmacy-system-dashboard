import { useState, useEffect } from 'react';
import { Button } from 'antd';
import { 
  ShoppingCartOutlined, 
  DollarOutlined, 
  CheckOutlined 
} from '@ant-design/icons';
import esES from './es_ES.json';
import './sale-toolbar.css';

export default function SaleToolbar({ selectedProducts, setVisible, addEmptyProduct }) {
  const [priceProducts, setPriceProducts] = useState(0);

  useEffect(() => {
    updatePriceProducts();
  }, [selectedProducts]);

  function addProduct() {
    addEmptyProduct?.();
  }

  function onClickSaveSale() {
    setVisible?.(true);
  }

  function updatePriceProducts() {
    const price = selectedProducts.reduce((acc, curr) => {
      return acc + (Number.isFinite(curr.total) ? curr.total : 0);
    }, 0);

    setPriceProducts(price);
  }

  return (
    <div className="sale-toolbar-container">
      <Button type="primary" size="large" onClick={addProduct} icon={<ShoppingCartOutlined />}>
        {esES.SALE_TOOLBAR.ADD_ITEM}
      </Button>
      <span></span>
      <Button type="dashed" size="large">
        {priceProducts} &nbsp;
        <DollarOutlined />
      </Button>
      <Button type="primary" danger size="large" onClick={onClickSaveSale} icon={<CheckOutlined />}>
        {esES.SALE_TOOLBAR.DO_SALE}
      </Button>
    </div>
  );
}