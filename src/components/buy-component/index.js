import React, { useState, useEffect, useRef } from 'react';
import { Tabs, Button, Drawer, Spin, notification } from 'antd';
import {
  TeamOutlined,
  ShoppingCartOutlined,
  LeftOutlined,
  RightOutlined
} from '@ant-design/icons';
import { BuyProvider } from './buy-products-context';
import pdfMake from 'pdfmake/build/pdfmake';
import * as pdfFonts from 'pdfmake/build/vfs_fonts'; // Importación corregida
import equal from 'fast-deep-equal';
import { generateEmptyProducts, displayNotificationMessage } from './../common/r-util';

import './buy-component.css';
import esES from './es_ES.json';

import TabProvider from './buy-product-tab-provider/TabProvider';
import TabProducts from './buy-product-tab-products/TabProducts';
import TabComplete from './buy-product-tab-complete/TabComplete';
import FormProduct from './../product-component/product-form';
import ProductEditForm from './../product-component/ProductEditForm';

// Asignación segura de fuentes para pdfmake
pdfMake.vfs = pdfFonts.pdfMake ? pdfFonts.pdfMake.vfs : pdfFonts;

const USER = JSON.parse(localStorage.getItem('user'));

const EMPTY_BUY_DATA = {
  typeBuy: 'effective',
  provider: {
    id: undefined,
    name: undefined,
    nit: undefined
  },
  billNumber: undefined,
  branchId: undefined, 
  warehouseId: undefined,
  description: undefined,
  selectedProducts: generateEmptyProducts(5, 'key'),
  userId: USER ? USER.id : '',
  totalPrice: undefined,
  discountPercentage: 0,
  discountCash: 0,
  finalPrice: undefined
};

const Buy = ({ 
  onFetchAllProducts, 
  onFetchAllProviders, 
  onFetchAllWarehouses, 
  onFetchAllMarks, 
  response, 
  loading, 
  onCreate, 
  onSaveProduct, 
  products, 
  providers, 
  branches, 
  warehouses, 
  marks 
}) => {
  const [currentTab, setCurrentTab] = useState('provider-tab');
  const [isNextVisible, setIsNextVisible] = useState(true);
  const [isBackVisible, setIsBackVisible] = useState(false);
  const [isNewProductVisible, setIsNewProductVisible] = useState(false);
  const [isEditProductVisible, setIsEditProductVisible] = useState(false);
  const [buyData, setBuyData] = useState(EMPTY_BUY_DATA);
  
  // Usar useRef para almacenar el valor anterior de response
  const prevResponseRef = useRef();

  useEffect(() => {
    onFetchAllProducts();
    onFetchAllProviders();
    onFetchAllWarehouses();
    onFetchAllMarks();
  }, [onFetchAllProducts, onFetchAllProviders, onFetchAllWarehouses, onFetchAllMarks]);

  useEffect(() => {
    // Guardar el valor actual de response en el ref al final del efecto
    prevResponseRef.current = response;
  });

  useEffect(() => {
    if (response && !equal(response, prevResponseRef.current)) {
      displayNotificationMessage(response, notification);

      if (response.status && response.status === 201) {
        const updatedEmptyBuyData = {
          ...EMPTY_BUY_DATA,
          selectedProducts: generateEmptyProducts(5, 'key')
        };
        setBuyData(updatedEmptyBuyData);
      }
    }
  }, [response]);

  const updateNavigationButtons = () => {
    switch(currentTab) {
      case 'provider-tab':
        setIsBackVisible(false);
        setIsNextVisible(true);
        break;
      case 'products-tab':
        setIsBackVisible(true);
        setIsNextVisible(true);
        break;
      case 'complete-tab':
        setIsBackVisible(true);
        setIsNextVisible(false);
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    updateNavigationButtons();
  }, [currentTab]);

  const next = () => {
    switch(currentTab) {
      case 'provider-tab':
        setCurrentTab('products-tab');
        break;
      case 'products-tab':
        setCurrentTab('complete-tab');
        break;
      default:
        break;
    }
  };

  const prev = () => {
    switch(currentTab) {
      case 'complete-tab':
        setCurrentTab('products-tab');
        break;
      case 'products-tab':
        setCurrentTab('provider-tab');
        break;
      default:
        break;
    }
  };

  const isValidProduct = (product) => {
    return product && buyData.selectedProducts.find(p => p.id === product.id);
  };

  const getCalculatedPrice = (productsSelected) => {
    let price = 0;
    if (Array.isArray(productsSelected)) {
      productsSelected.forEach(p => {
        price += !isNaN(p.total) ? parseFloat(p.total) : 0;
      });
    }
    return price;
  };

  const addProductSelectedById = (recordId, productId) => {
    if (recordId && productId) {
      const product = products.find(p => String(p.id) === String(productId));
      if (product) {
        const updatedProductsSel = buyData.selectedProducts.map(p => {
          if (p.key === recordId) {
            const quantity = 1;
            const total = 0;
            return {...p, ...product, quantity, total};
          }
          return p;
        });

        const priceProductsSelected = getCalculatedPrice(updatedProductsSel);
        setBuyData({
          ...buyData, 
          selectedProducts: updatedProductsSel,
          totalPrice: priceProductsSelected
        });
      }
    }
  };

  const addEmptyProduct = () => {
    const { selectedProducts } = buyData;
    setBuyData({
      ...buyData, 
      selectedProducts: [...selectedProducts, { key: Date.now() }]
    });
  };

  const clearProductSelectedById = (recordId) => {
    if (recordId) {
      const { selectedProducts } = buyData;
      const product = selectedProducts.find(p => String(p.key) === String(recordId));
      if (product) {
        const updatedProductsSel = selectedProducts.map(p => {
          if (p.key === recordId) {
            return { key: recordId };
          }
          return p;
        });

        const priceProductsSelected = getCalculatedPrice(updatedProductsSel);
        setBuyData({ 
          ...buyData, 
          selectedProducts: updatedProductsSel,
          totalPrice: priceProductsSelected
        });
      }
    }
  };

  const updateSelectedProduct = (selected, values) => {
    if (isValidProduct(selected)) {
      const { selectedProducts } = buyData;
      const updatedProductsSel = selectedProducts.map(product => {
        return product.key === selected.key ? {...product, ...values} : product;
      });

      const priceProductsSelected = getCalculatedPrice(updatedProductsSel);
      setBuyData({
        ...buyData,
        selectedProducts: updatedProductsSel,
        totalPrice: priceProductsSelected
      });
    }
  };

  const displayNewProduct = () => {
    setIsNewProductVisible(true);
  };

  const displayEditProduct = () => {
    setIsEditProductVisible(true);
  };

  const closeNewProduct = () => {
    setIsNewProductVisible(false);
  };

  const closeEditProduct = () => {
    setIsEditProductVisible(false);
  };

  const onChangeTab = (value) => {
    setCurrentTab(value);
  };

  const removeSelectedProduct = (selected) => {
    if (selected) {
      const { selectedProducts } = buyData;
      const updatedProductsSel = selectedProducts.filter(p => p.key !== selected.key);
      const priceProductsSelected = getCalculatedPrice(updatedProductsSel);
      setBuyData({ 
        ...buyData, 
        selectedProducts: updatedProductsSel,
        totalPrice: priceProductsSelected
      });
    }
  };

  const updateBuyData = (data) => {
    if (data) {
      const updatedData = { ...buyData, ...data };
      setBuyData(updatedData);
    }
  };

  const formatBuyData = (data) => {
    if (data.selectedProducts) {
      const filteredProd = data.selectedProducts.filter(p => p.id && p.name);
      const products = filteredProd.map(p => ({
        ...p, 
        expiration: p.expiration ? p.expiration.format('YYYY-MM-DD 00:00:00') : p.expiration
      }));

      const result = {...data, products};
      delete result.selectedProducts;
      return result;
    }
    return data;
  };

  const saveBuy = () => {
    if (buyData.warehouseId) {
      if (typeof onCreate === "function") {
        const data = formatBuyData(buyData);
        onCreate(data);
      }
    } else {
      displayNotificationMessage({ 
        status: 500, 
        message: esES.BUY.REQUIRED_WAREHOUSE
      }, notification);
    }
  };

  const items = [
    {
      key: 'provider-tab',
      label: (
        <span>
          <TeamOutlined />
          {esES.BUY.SELECT_PROVIDER}
        </span>
      ),
      children: (
        <TabProvider 
          providers={providers} 
          branches={branches} 
          warehouses={warehouses}
        />
      )
    },
    {
      key: 'products-tab',
      label: (
        <span>
          <ShoppingCartOutlined />
          {esES.BUY.SELECT_PRODUCTS}
        </span>
      ),
      children: (
        <TabProducts 
          products={products} 
          selectedProducts={buyData.selectedProducts}
        />
      )
    },
    {
      key: 'complete-tab',
      label: (
        <span>
          <ShoppingCartOutlined />
          {esES.BUY.COMPLETE_BUY}
        </span>
      ),
      children: (
        <TabComplete 
          price={buyData.totalPrice}
          selectedProducts={buyData.selectedProducts}
        />
      )
    }
  ];

  return (
    <BuyProvider value={{
      addProductSelectedById,
      clearProductSelectedById,
      updateSelectedProduct,
      removeSelectedProduct,
      addEmptyProduct,
      displayNewProduct,
      displayEditProduct,
      saveBuy,
      updateBuyData,
      buyData
    }}>
      <div className="container-buy">
        <Spin spinning={loading} tip="Cargando...">
          <Tabs 
            onChange={onChangeTab} 
            activeKey={currentTab}
            className="container-buy-tabs"
            type="card"
            items={items}
          />
          <div className="navigation-tabs-buttons">
            {isBackVisible && (
              <Button size="large" type="primary" icon={<LeftOutlined />} onClick={prev}>
                {esES.BUY.BACK}
              </Button>
            )}
            {isNextVisible && (
              <Button size="large" type="primary" icon={<RightOutlined />} onClick={next}>
                {esES.BUY.NEXT}
              </Button>
            )}
          </div>
          <Drawer 
            title={esES.BUY.CREATE_PRODUCT} 
            placement="right" 
            closable={true} 
            width={400} 
            destroyOnClose={true}
            onClose={closeNewProduct}
            open={isNewProductVisible}
          >
            <FormProduct 
              save={onSaveProduct}
              marks={marks}
            />
          </Drawer>
          <Drawer 
            title={esES.BUY.EDIT_PRODUCT} 
            placement="right" 
            closable={true} 
            width={400} 
            destroyOnClose={true}
            onClose={closeEditProduct}
            open={isEditProductVisible}
          >
            <ProductEditForm
              save={onSaveProduct}
              products={products}
              marks={marks}
            />
          </Drawer>
        </Spin>
      </div>
    </BuyProvider>
  );
};

export default Buy;