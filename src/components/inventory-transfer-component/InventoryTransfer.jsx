import { useState, useEffect } from 'react';
import { Tabs } from 'antd';
import { OrderedListOutlined, FilterOutlined } from '@ant-design/icons';
import TabTableTransfer from './TabTableTransfer';
import TabFormTransfer from './TabFormTransfer';
import esES from './es_ES.json';
import './InventoryTransfer.css';

const { TabPane } = Tabs;

export default function InventoryTransfer(props) {
  const [currentTab, setCurrentTab] = useState('form-transfer-tab');

  useEffect(() => {
    // Verificación segura de funciones antes de invocarlas :cite[1]:cite[2]
    props.onFetchAllWarehouses?.();
    props.onFetchAllTransfers?.();
  }, []);

  function onChangeTab(value) {
    setCurrentTab(value);
  }

  return (
    <Tabs 
      onChange={onChangeTab}
      activeKey={currentTab}
      className="container-inventory-transfer-tabs"
      type="card"
    >
      <TabPane 
        key="list-transfer-tab"
        tab={<span><OrderedListOutlined />{esES.TRANSFER.TRANSFER_LIST}</span>}
      >
        <TabTableTransfer
          transfers={props.transfers || []}
          onDeleteTransfer={props.onDeleteTransfer}
          response={props.response}
          loading={props.loading}
        />
      </TabPane>
      <TabPane 
        key="form-transfer-tab" 
        tab={<span><FilterOutlined />{esES.TRANSFER.TRANSFER_FORM}</span>}
      >
        <TabFormTransfer 
          response={props.response}
          loading={props.loading}
          onTransferProducts={props.onTransferProducts}
          warehouses={props.warehouses || []}
          onFetchProductsByWarehouse={props.onFetchProductsByWarehouse}
          onFetchAllWarehouses={props.onFetchAllWarehouses}
        />
      </TabPane>
    </Tabs>
  );
}