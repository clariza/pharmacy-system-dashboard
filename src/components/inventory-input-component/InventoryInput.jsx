import { useState, useEffect } from 'react';
import { Tabs, Drawer, notification } from 'antd';
import { CarryOutOutlined, OrderedListOutlined, FilterOutlined } from '@ant-design/icons';
import TabCreateInput from './TabCreateInput';
import TabTableInput from './TabTableInput';
import TabQueryInput from './TabQueryInput';
import FormWarehouse from '../warehouse-component/WarehouseForm';
import { generateEmptyProducts } from '../common/r-util';

import esES from './es_ES.json';
import BuyContext from './../buy-component/buy-products-context';
import { displayNotificationMessage } from './../common/r-util';

const { TabPane } = Tabs;

// Mejor manejo del usuario en localStorage
const getCurrentUser = () => {
  try {
    const userData = localStorage.getItem('user');
    return userData ? JSON.parse(userData) : null;
  } catch (error) {
    console.error('Error parsing user data:', error);
    return null;
  }
};

const USER = getCurrentUser();

export default function InventoryInput(props) {
  const [visibleWarehouseForm, setVisibleWarehouseForm] = useState(false);
  const [currentTab, setCurrentTab] = useState('list-input-tab');
  const [inputInventoryData, setInputInventoryData] = useState({
    warehouseId: undefined,
    userId: USER ? USER.id : undefined, 
    selectedProducts: generateEmptyProducts(5, 'key')
  });

  useEffect(() => {
    // Verificación más robusta de las funciones
    const fetchData = async () => {
      try {
        if (typeof props.onFetchAllProduct === 'function') {
          await props.onFetchAllProduct();
        }
        if (typeof props.onFetchAllMark === 'function') {
          await props.onFetchAllMark();
        }
        if (typeof props.onFetchAllWarehouses === 'function') {
          await props.onFetchAllWarehouses();
        }
        if (typeof props.onFetchAllInventoryInput === 'function') {
          await props.onFetchAllInventoryInput();
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        displayNotificationMessage({ 
          status: 500, 
          message: 'Error al cargar los datos iniciales' 
        }, notification);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (props.response?.status === 201) {
      setInputInventoryData(prev => ({
        ...prev,
        selectedProducts: generateEmptyProducts(5, 'key')
      }));
    }
  }, [props.response]);

  function displayNewWarehouse() {
    setVisibleWarehouseForm(true);
  }

  function closeNewWarehouse() {
    setVisibleWarehouseForm(false);
  }

  function onChangeTab(value) {
    setCurrentTab(value);
  }

  function addEmptyProduct() {
    const { selectedProducts } = inputInventoryData;
    setInputInventoryData({
      ...inputInventoryData, 
      selectedProducts: [...selectedProducts, { key: (new Date()).getTime() }]
    });
  }

  function addProductSelectedById(recordId, productId) {
    if (recordId && productId) {
      const product = props.products.find(p => String(p.id) === String(productId));
      const { selectedProducts } = inputInventoryData;
      if (product) {
        let updatedProductsSel = [];
        updatedProductsSel = selectedProducts.map(p => {
          if (p.key === recordId) {
            const quantity = 1;
            const total = 0;

            return {...p, ...product, quantity, total};
          }

          return p;
        });

        setInputInventoryData({
          ...inputInventoryData, 
          selectedProducts: updatedProductsSel
        });
      }
    }
  }

  function clearProductSelectedById(recordId) {
    if (recordId) {
      const { selectedProducts } = inputInventoryData;
      const product = selectedProducts.find(p => String(p.key) === String(recordId));

      if (product) {
        const updatedProductsSel = selectedProducts.map(p => {
          if (p.key === recordId) {
            return { key: (new Date()).getTime() };
          }

          return p;
        });

        setInputInventoryData({
          ...inputInventoryData, 
          selectedProducts: updatedProductsSel
        });
      }
    }
  }

  function updateSelectedProduct(selected, values) {
    if (isValidProduct(selected)) {
      const { selectedProducts } = inputInventoryData;
      const updatedProductsSel = selectedProducts.map(product => {
        return product.key === selected.key ? {...product, ...values} : product;
      });

      setInputInventoryData({
        ...inputInventoryData, 
        selectedProducts: updatedProductsSel
      });
    }
  }

  function removeSelectedProduct(selected) {
    if (selected) {
      const { selectedProducts } = inputInventoryData;
      const updatedProductsSel = [...selectedProducts.filter(p => p.key !== selected.key)];
      setInputInventoryData({
        ...inputInventoryData, 
        selectedProducts: updatedProductsSel
      });
    }
  }

  function isValidProduct(product) {
    const { selectedProducts } = inputInventoryData;
    return product && selectedProducts.find(p => p.id === product.id);
  }

  function formatBuyData(selectedProducts) {
    if (selectedProducts) {
      const filteredProd = selectedProducts.filter(p => p.id && p.name);
      const products = filteredProd.map(p => ({...p, 
        expiration: p.expiration ? p.expiration.format('YYYY-MM-DD 00:00:00') : p.expiration
      }));

      return products;
    }
  }

  function saveInputInventoryData() {
    if (inputInventoryData.warehouseId) {
      const products = formatBuyData(inputInventoryData.selectedProducts);
      if (typeof props.onSaveInput === "function") {
        props.onSaveInput({
          ...inputInventoryData,
          products
        }, true);
      }
    } else {
      displayNotificationMessage({ 
        status: 500, 
        message: esES.INVENTORY_INPUT.REQUIRED_WAREHOUSE
      }, notification);
    }
  }

  function onQueryInputs(filters) {
    if (props.onQueryInputs && typeof(props.onQueryInputs) === 'function') {
      props.onQueryInputs(filters);
    }
  }

  return (
    <BuyContext.Provider value={{ 
      addProductSelectedById, 
      addEmptyProduct,
      displayNewWarehouse,
      updateSelectedProduct,
      clearProductSelectedById,
      removeSelectedProduct,
      inputInventoryData,
      setInputInventoryData,
      saveInputInventoryData,
      onQueryInputs,
      loading: props.loading,
      response: props.response,
      onDelete: props.onDelete
    }}>
      <div className="container-inventory-input">
        <Tabs 
          onChange={onChangeTab}
          activeKey={currentTab}
          className="container-inventory-input-tabs"
          type="card">
          <TabPane 
            key="create-input-tab" 
            tab={<span><CarryOutOutlined />{esES.INVENTORY_INPUT.NEW_INPUT}</span>}
          >
            <TabCreateInput 
              products={props.products || []} 
              warehouses={props.warehouses || []} />
          </TabPane>
          <TabPane 
            key="list-input-tab" 
            tab={<span><OrderedListOutlined />{esES.INVENTORY_INPUT.INPUT_LIST}</span>}
          >
            <TabTableInput 
              products={props.products || []}
              inputs={props.inputs || []}
              warehouses={props.warehouses || []}
              onSaveInput={props.onSaveInput}
            />
          </TabPane>
          <TabPane 
            key="query-input-tab" 
            tab={<span><FilterOutlined />{esES.INVENTORY_INPUT.INPUT_QUERY}</span>}
          >
            <TabQueryInput 
              inputs={props.inputs || []}
              products={props.products || []}
              marks={props.marks || []}
              queryInputs={props.queryInputs || []}
              warehouses={props.warehouses || []}
            />
          </TabPane>
        </Tabs>
        <Drawer 
          title={esES.INVENTORY_INPUT.CREATE_WAREHOUSE_BRANCH} 
          placement="right" 
          closable={true} 
          width={400} 
          destroyOnClose={true}
          onClose={closeNewWarehouse}
          open={visibleWarehouseForm}>
          <FormWarehouse save={props.onSaveWarehouse} />
        </Drawer>
      </div>
    </BuyContext.Provider>
  );

}