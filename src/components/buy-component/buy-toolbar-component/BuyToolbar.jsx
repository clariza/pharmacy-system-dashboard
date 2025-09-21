import React, { useState, useContext, useEffect } from 'react';
import { Button, Dropdown } from 'antd';
import { 
  PlusOutlined, 
  EditOutlined, 
  ShoppingCartOutlined, 
  DownOutlined, 
  DollarOutlined 
} from '@ant-design/icons';
import BuyContext from '../buy-products-context';
import esES from './es_ES.json';
import './buy-toolbar-component.css';

export default function BuyToolbar({ selectedProducts }) {
  const { addEmptyProduct, displayNewProduct, displayEditProduct } = useContext(BuyContext);
  const [priceProducts, setPriceProducts] = useState(0);

  const items = [
    {
      key: 'new-product',
      label: (
        <>
          <PlusOutlined /> {esES.BUY_TOOLBAR.CREATE_ITEM}
        </>
      ),
      onClick: onClickNewProduct
    },
    {
      key: 'edit-product',
      label: (
        <>
          <EditOutlined /> {esES.BUY_TOOLBAR.EDIT_ITEM}
        </>
      ),
      onClick: onClickEditProduct
    }
  ];

  useEffect(() => {
    updatePriceProducts();
  }, [selectedProducts]);

  function addProduct() {
    addEmptyProduct();
  }

  function onClickNewProduct() {
    displayNewProduct();
  }

  function onClickEditProduct() {
    displayEditProduct();
  }

  function updatePriceProducts() {    
    const price = selectedProducts.reduce((acc, curr) => {
      return acc + (!isNaN(curr.total) ? curr.total : 0);
    }, 0);

    setPriceProducts(price);
  }

  return (
    <div className="buy-toolbar-container">
      <Button type="primary" size="large" onClick={addProduct}>
        <ShoppingCartOutlined />
        {esES.BUY_TOOLBAR.ADD_ITEM}
      </Button>
      <Dropdown menu={{ items }}>
        <Button type="primary" size="large">
          {esES.BUY_TOOLBAR.ITEMS} <DownOutlined />
        </Button>
      </Dropdown>
      <span></span>
      <Button className="buy-toolbar-price-products" type="dashed" size="large">
        {priceProducts} &nbsp;
        <DollarOutlined />
      </Button>
    </div>
  );
}