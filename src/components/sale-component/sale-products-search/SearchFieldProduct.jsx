import { useState } from 'react';
import { Row, Col, Input, Spin, Dropdown, Menu } from 'antd';
import {
  BarcodeOutlined,
  ProfileOutlined,
  ExperimentOutlined,
  ZoomInOutlined
} from '@ant-design/icons';
import './sale-products-search.css';

const searchByObj = {
  code: 'Codigo',
  name: 'Nombre',
  active: 'Activo'
};

export default function SaleProductSearch({ products, setFilteredProducts }) {
  const [criteria, setCriteria] = useState('name');
  const [searchValue, setSearchValue] = useState('');

  const searchMenuItems = [
    {
      key: 'code',
      label: (
        <>
          <BarcodeOutlined />
          {searchByObj.code}
        </>
      )
    },
    {
      key: 'name',
      label: (
        <>
          <ProfileOutlined />
          {searchByObj.name}
        </>
      )
    },
    {
      key: 'active',
      label: (
        <>
          <ExperimentOutlined />
          {searchByObj.active}
        </>
      )
    }
  ];

  function onClickSearchMenu({ key }) {
    setCriteria(key);
  }

  function onSearchProduct(evt) {
    const searchText = evt.target.value;
    setSearchValue(searchText);

    if (Array.isArray(products)) {
      if (searchText !== '' && searchText !== undefined) {
        const result = products.filter(product => 
          searchBy(product, searchText, criteria)
        );
        setFilteredProducts?.(result);
      }
    }
  }

  function searchBy(product, searchText, criteria) {
    switch (criteria) {
      case 'name':
        return product.name?.toLowerCase().startsWith(searchText.toLowerCase());
      case 'code':
        return product.barcode?.toLowerCase().startsWith(searchText.toLowerCase());
      case 'active':
        return product.active?.toLowerCase().startsWith(searchText.toLowerCase());
      default:
        return false;
    }
  }

  return (
    <Spin tip="Cargando..." spinning={false}>
      <Row className="container-search-fields" justify="center" gutter={[4, 40]}>
        <Col span={20}>
          <Input
            autoFocus
            name="searchValue"
            allowClear
            value={searchValue}
            placeholder={`Buscar Producto Por ${searchByObj[criteria]}`}
            size="large"
            onChange={onSearchProduct}
          />
        </Col>
        <Col span={4}>
          <Dropdown.Button
            type="primary"
            size="large"
            menu={{
              items: searchMenuItems,
              onClick: onClickSearchMenu
            }}
            icon={<ZoomInOutlined />}
          >
            Buscar
          </Dropdown.Button>
        </Col>
      </Row>
    </Spin>
  );
}