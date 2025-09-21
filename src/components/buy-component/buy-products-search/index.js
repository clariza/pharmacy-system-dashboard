import React, { useState, useContext } from 'react';
import { Row, Col, Input, Spin, Dropdown, Button } from 'antd';
import { 
  BarcodeOutlined, 
  ProfileOutlined, 
  ExperimentOutlined, 
  DatabaseOutlined, 
  BgColorsOutlined, 
  ZoomInOutlined 
} from '@ant-design/icons';
import BuyContext from './../buy-products-context';
import './buy-products-search.css';
import esES from './../es_ES.json';

const MAX_LENGTH_RESULT = 50;

const searchByObj = {
  code: 'Codigo',
  name: 'Nombre',
  active: 'Activo',
  mark: 'Marca',
  composition: 'Composicion'
};

const BuyProductSearch = ({ products }) => {
  const context = useContext(BuyContext);
  const [loading, setLoading] = useState(false);
  const [searchBy, setSearchBy] = useState('code');
  const [searchProducts, setSearchProducts] = useState([]);
  const [searchValue, setSearchValue] = useState('');

  const onClickSearchMenu = ({ key }) => {
    setSearchBy(key);
  };

  const onSearchProduct = (evt) => {
    const searchText = evt.target.value;
    setSearchValue(searchText);

    if (Array.isArray(products)) {
      if (searchText) {
        const result = products.filter(product => 
          searchBy(product, searchText, searchBy)
        );

        if (result.length > MAX_LENGTH_RESULT) {
          setSearchProducts(result.slice(0, MAX_LENGTH_RESULT));
        } else {
          setSearchProducts(result);
        }

        context.setProductsFiltered(result);
      } else {
        setSearchProducts([]);
        context.setProductsFiltered([]);
      }
    }
  };

  searchBy = (product, searchText, criteria) => {
    switch (criteria) {
      case 'name':
        return product.name?.toLowerCase().startsWith(searchText.toLowerCase());
      case 'code':
        return product.id?.toLowerCase().startsWith(searchText.toLowerCase());
      default:
        return false;
    }
  };

  const items = [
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
    },
    {
      key: 'mark',
      label: (
        <>
          <DatabaseOutlined />
          {searchByObj.mark}
        </>
      )
    },
    {
      key: 'composition',
      label: (
        <>
          <BgColorsOutlined />
          {searchByObj.composition}
        </>
      )
    }
  ];

  return (
    <Spin tip={esES.BUY.LOADING} spinning={loading}>
      <Row className="container-search-fields" justify="center" gutter={[4, 40]}>
        <Col span={20}>
          <Input
            autoFocus={true}
            name="searchValue"
            allowClear={true}
            value={searchValue}
            placeholder={`${esES.BUY.SEARCH_PRODUCT_BY} ${searchByObj[searchBy]}`}
            size="large"
            onChange={onSearchProduct}
          />
        </Col>
        <Col span={4}>
          <Dropdown.Button
            type="primary"
            size="large"
            menu={{ items, onClick: onClickSearchMenu }}
            icon={<ZoomInOutlined />}
          >
            {esES.BUY.SEARCH}
          </Dropdown.Button>
        </Col>
      </Row>
    </Spin>
  );
};

export default BuyProductSearch;