import { useState, useEffect, useRef } from 'react';
import { Row, Col, Tabs, notification } from 'antd';
import equal from 'fast-deep-equal';
import { SaleProvider } from './sale-products-context';
import SalePane from './SalePane/SalePane';
import './sale-component.css';
import { displayNotificationMessage } from '../common/r-util';

// Obtener usuario de forma segura
const getStoredUser = () => {
  try {
    const userData = localStorage.getItem('user');
    return userData ? JSON.parse(userData) : null;
  } catch (error) {
    console.error('Error parsing user data from localStorage:', error);
    return null;
  }
};

const USER = getStoredUser();

export default function Sale({
  onFecthAllWarehouseProducts,
  onFecthAllClients,
  onFetchProductAvailabilityByWarehouse,
  onFetchSalesByProduct,
  onFetchTransfersByProduct,
  onCreate,
  loading,
  response,
  clients,
  warehouseProducts
}) {
  const newTabIndex = useRef(0);
  const [panes, setPanes] = useState([]);
  const [activeKey, setActiveKey] = useState(`sale-${newTabIndex.current}`);
  const prevResponseRef = useRef();

  useEffect(() => {
    // Verificar que USER y USER.warehouseId existan antes de usarlos
    if (USER && USER.warehouseId) {
      onFecthAllWarehouseProducts(USER.warehouseId);
    } else {
      console.error('User or warehouseId not found in localStorage');
      // Puedes agregar aquí un redireccionamiento a login o mostrar un mensaje al usuario
      notification.error({
        message: 'Error',
        description: 'Usuario no autenticado. Por favor, inicie sesión.',
      });
    }
    
    onFecthAllClients();
    add();
  }, []);

  useEffect(() => {
    prevResponseRef.current = response;
  });

  useEffect(() => {
    if (prevResponseRef.current && !equal(response, prevResponseRef.current)) {
      if (response && response.status === 201) {
        displayNotificationMessage(response, notification);
        // Verificar nuevamente que USER y USER.warehouseId existan
        if (USER && USER.warehouseId) {
          onFecthAllWarehouseProducts(USER.warehouseId);
        }
        onFecthAllClients();
      }
    }
  }, [response]);

  const formatWarehouseProducts = (warehouseProducts) => {
    let result = [];

    if (warehouseProducts && Array.isArray(warehouseProducts)) {
      const wp = warehouseProducts.map(wp => ({
        ...wp.detail.product,
        warehouseProductId: wp.id,
        availability: wp.availability,
        detailProductId: wp.detail.id,
        elaboration: wp.detail.elaboration,
        expiration: wp.detail.expiration,
        buyPrice: wp.detail.buy_price,
        salePrice: wp.detail.sale_price,
        warehouse: wp.warehouse
      }));

      // Remove duplicates from warehouse products (many buys of the same product)
      result = [...new Map(wp.map(v => [v.id, v])).values()];
    }

    return result;
  };

  const onChangeTab = (activeKey) => {
    setActiveKey(activeKey);
  };

  const onEditTab = (targetKey, action) => {
    if (action === 'add') {
      add();
    } else if (action === 'remove') {
      remove(targetKey);
    }
  };

  const add = () => {
    newTabIndex.current++;
    const key = `sale-${newTabIndex.current}`;
    const newPanes = [...panes];
    newPanes.push({
      title: `VENTA ${newTabIndex.current}`,
      key: key,
      content: <SalePane />
    });

    setPanes(newPanes);
    setActiveKey(key);
  };

  const remove = (targetKey) => {
    let newActiveKey = activeKey;
    let lastIndex;
    
    panes.forEach((pane, i) => {
      if (pane.key === targetKey) {
        lastIndex = i - 1;
      }
    });

    const newPanes = panes.filter(pane => pane.key !== targetKey);
    
    if (newPanes.length && newActiveKey === targetKey) {
      if (lastIndex >= 0) {
        newActiveKey = newPanes[lastIndex].key;
      } else {
        newActiveKey = newPanes[0].key;
      }
    }

    setPanes(newPanes);
    setActiveKey(newActiveKey);
  };

  const items = panes.map(pane => ({
    label: pane.title,
    key: pane.key,
    children: pane.content,
    closable: true
  }));

  return (
    <SaleProvider value={{
      clients: clients,
      warehouseProducts: formatWarehouseProducts(warehouseProducts),
      onFetchProductAvailabilityByWarehouse: onFetchProductAvailabilityByWarehouse,
      onFetchSalesByProduct: onFetchSalesByProduct,
      onFetchTransfersByProduct: onFetchTransfersByProduct,
      saveSaleData: onCreatgie,
      loading: loading,
      response: response
    }}>
      <Row>
        <Col span={24}>
          <Tabs
            onChange={onChangeTab}
            activeKey={activeKey}
            type="editable-card"
            onEdit={onEditTab}
            items={items}
          />
        </Col>
      </Row>
    </SaleProvider>
  );
}