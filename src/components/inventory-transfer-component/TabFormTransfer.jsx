import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Select, Button, InputNumber, notification } from 'antd';
import RTable from './../common/r-table';
import { displayNotificationMessage } from './../common/r-util';
import { toPascalCase } from '../common/r-util';
import './InventoryTransfer.css';

const { Option, OptGroup } = Select;
const USER = JSON.parse(localStorage.getItem('user'));

export default function TabFormTransfer(props) {
  const columnsSource = [{
    title: 'Codigo de barras',
    column: 'barcode',
    search: true,
    sorter: true
  }, {
    title: 'Nombre',
    column: 'productName',
    search: true,
    sorter: true
  }, {
    title: 'Disponibilidad',
    column: 'availability'
  }, {
    title: 'Transferir',
    column: 'quantity',
    render: (text, record) => (
      <InputNumber 
        defaultValue={0}
        min={0}
        max={record.availability}
        onChange={(val) => onChangeQuantityTransfer(record, val)}
      />
    )
  }];
  
  const columnsDestiny = [{
    title: 'Codigo de barras',
    column: 'barcode',
    search: true,
    sorter: true
  }, {
    title: 'Nombre',
    column: 'productName',
    search: true,
    sorter: true
  }, {
    title: 'Disponibilidad',
    column: 'availability'
  }];

  const [warehouseSource, setWarehouseSource] = useState(undefined);
  const [warehouseDestiny, setWarehouseDestiny] = useState(undefined);
  const [productsTransfer, setProductsTransfer] = useState([]);
  const [productsSource, setProductsSource] = useState([]);
  const [productsDestiny, setProductsDestiny] = useState([]);
  const [isTransferible, setIsTransferible] = useState(false);

  useEffect(() => {
    props.onFetchAllWarehouses();
  }, []);

  useEffect(() => {
    checkIsTransferible();
    updateWarehouseSourceTable();
  }, [warehouseSource]);

  useEffect(() => {
    checkIsTransferible();
    updateWarehouseDestinyTable();
  }, [warehouseDestiny]);

  useEffect(() => {
    checkIsTransferible();
  }, [productsTransfer]);

  useEffect(() => {
    if (props.response?.message?.includes('Transfer')) {
      displayNotificationMessage(props.response, notification);
      
      if (props.response.status === 201) {
        updateWarehouseSourceTable();
        updateWarehouseDestinyTable();
      }
    }
  }, [props.response]);

  const updateWarehouseSourceTable = () => {
    setProductsSource([]);
    if (warehouseSource) {
      props.onFetchProductsByWarehouse(warehouseSource)
        .then(result => {
          const products = result?.products ?? [];
          setProductsSource(products);
        });
    }
  };

  const updateWarehouseDestinyTable = () => {
    setProductsDestiny([]);
    if (warehouseDestiny) {
      props.onFetchProductsByWarehouse(warehouseDestiny)
        .then(result => {
          const products = result.products;
          setProductsDestiny(products);
      });
    }
  };

  const checkIsTransferible = () => {
    const transferible = (warehouseSource !== warehouseDestiny && 
      warehouseSource !== undefined && 
      warehouseDestiny !== undefined && 
      productsTransfer.length > 0);

    setIsTransferible(transferible);
  };

  const onChangeQuantityTransfer = (record, val) => {
    const index = productsTransfer.findIndex(p => p.productId === record.productId);
    if (val) {
      if (index >= 0) {
        const arr = [...productsTransfer];
        arr[index].transfer = val;
        setProductsTransfer(arr);
      } else {
        const product = {...record, transfer: val};
        setProductsTransfer(prev => [...prev, product]);
      }
    } else {
      setProductsTransfer(prev => prev.filter((_, i) => i !== index));
    }
  };

  const warehouseGroup = props.warehouses && (
    <OptGroup label="Sucursales / Almacenes">
      {props.warehouses.map(w =>
        <Option key={w.id} value={w.id}>
          {toPascalCase(w.name)}
        </Option>
      )}
    </OptGroup>
  );

  const onTransferClick = () => {
    if (warehouseSource && warehouseDestiny && productsTransfer.length > 0) {
      props.onTransferProducts(warehouseSource, warehouseDestiny, productsTransfer, USER.id);
    }
  };

  return (
    <Card title="Transferencias">
      <Row gutter={[16, 16]}>
        <Col span={12}><span className="label-transfer-title">Origen</span></Col>
        <Col span={12}><span className="label-transfer-title">Destino</span></Col>
      </Row>
      <Row gutter={[16, 16]}>
        <Col span={12}>
          <Select
            showSearch
            className="warehouse-select"
            allowClear={true}
            placeholder="Sucursal / Almacen"
            optionFilterProp="children"
            onChange={setWarehouseSource}
            value={warehouseSource}
          >
            {warehouseGroup}
          </Select>
        </Col>
        <Col span={12}>
          <Select
            showSearch
            className="warehouse-select"
            allowClear={true}
            placeholder="Sucursal / Almacen"
            optionFilterProp="children"
            onChange={setWarehouseDestiny}
            value={warehouseDestiny}
          >
            {warehouseGroup}
          </Select>
        </Col>
      </Row>
      <Row gutter={[16, 16]}>
        <Col span={12}>
          <RTable 
            columns={columnsSource} 
            data={productsSource} 
            loading={props.loading} 
            rowKey="productId"
          />
        </Col>
        <Col span={12}>
          <RTable 
            columns={columnsDestiny} 
            data={productsDestiny}
            loading={props.loading} 
            rowKey="productId"
          />
        </Col>
      </Row>
      <Row gutter={[16, 16]}>
        <Col offset={8} span={8}>
          <Button 
            type="primary" 
            size="large" 
            disabled={!isTransferible}
            onClick={onTransferClick} 
            block
          >
            Transferir
          </Button>
        </Col>
      </Row>
    </Card>
  );
}