import { useState, useEffect, useActionState, useOptimistic } from 'react';
import { Table, Button, Tooltip, InputNumber, Layout, Tag } from 'antd';
import { MinusOutlined } from '@ant-design/icons';
import InputSearchByName from './InputSearchByName';
import InputSearchByCode from './InputSearchByCode';
import SaleProductsDetailModal from './../sale-products-grid/SaleProductsDetailModal';
import moment from 'moment';
import './sale-products-list.css';
import esES from './es_ES.json';

const ButtonGroup = Button.Group;
const { Content } = Layout;

export default function SaleProductList(props) {
  const [visibleProductDesc, setVisibleProductDesc] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState({});
  const [columnName, setColumnName] = useState(esES.SALE.PRODUCT.NAME);

  // Uso de useActionState para manejo de estado de acciones
  const [error, submitAction, isPending] = useActionState(
    async (previousState, formData) => {
      // Lógica para manejar envíos de formularios
      return null;
    },
    null
  );

  // Uso de useOptimistic para actualizaciones optimistas
  const [optimisticProducts, setOptimisticProducts] = useOptimistic(
    props.selectedProducts,
    (currentProducts, updatedProduct) => {
      return currentProducts.map(product =>
        product.id === updatedProduct.id ? updatedProduct : product
      );
    }
  );

  useEffect(() => {
    setColumnName(isActiveCriteria() ? esES.SALE.PRODUCT.ACTIVE : esES.SALE.PRODUCT.NAME);
  }, [props.searchProductCriteria]);

  function getExpireColor(text) {
    const now = moment();
    const expireDate = moment(new Date(text));
    const diffMonths = now.diff(expireDate, 'months');

    if (0 <= diffMonths) {
      return 'red';
    }

    if (-3 <= diffMonths) {
      return 'orange';
    }

    if (-6 <= diffMonths) {
      return 'green';
    }

    return '';
  }

  function renderExpiration(expireDate) {
    if (expireDate) {
      return (
        <Tag color={getExpireColor(expireDate)}>
          {moment(new Date(expireDate)).format('MMMM, YYYY').toUpperCase()}
        </Tag>
      );
    }

    return <label></label>;
  }

  function renderDetail(record) {
    if (record && record.barcode) {
      return (
        <Button type="link" onClick={() => onClickDetailProduct(record)}>
          {esES.SALE.PRODUCT.SEE_DETAIL}
        </Button>
      );
    }

    return <label></label>;
  }

  function onClickDetailProduct(product) {
    setVisibleProductDesc(true);
    setSelectedProduct(product);
  }

  function isActiveCriteria() {
    return props.searchProductCriteria === 'active';
  }

  const columns = [
    {
      title: esES.SALE.PRODUCT.CODE,
      dataIndex: 'barcode',
      key: 'barcode',
      width: 160,
      render: (text, record) => (
        <InputSearchByCode
          addProduct={props.addProductSelectedById}
          clearProduct={props.clearProductSelectedById}
          products={props.products}
          record={record}
          defaultValue={text}
        />
      )
    },
    {
      title: columnName,
      dataIndex: 'name',
      key: 'name',
      width: 400,
      render: (text, record) => (
        <InputSearchByName
          addProduct={props.addProductSelectedById}
          clearProduct={props.clearProductSelectedById}
          products={props.products}
          record={record}
          defaultValue={text}
          criteria={props.searchProductCriteria}
        />
      )
    },
    {
      title: esES.SALE.PRODUCT.AVAILABILITY,
      dataIndex: 'availability',
      key: 'availability',
      width: 100,
      render: (value) => (
        <Button block type="dashed">
          {value}
        </Button>
      )
    },
    {
      title: esES.SALE.PRODUCT.QUANTITY,
      dataIndex: 'quantity',
      key: 'quantity',
      width: 100,
      render: (text, record) => (
        <InputNumber 
          defaultValue={text}
          value={text}
          size="default" 
          min={0}
          max={100000}
          onChange={(val) => onChangeQuantity(val, record)}
          disabled={isPending}
        />
      )
    },
    {
      title: esES.SALE.PRODUCT.PRICE_SALE,
      dataIndex: 'salePrice',
      key: 'salePrice',
      render: (text, record) => (
        <InputNumber 
          size="default" 
          name="salePrice"
          defaultValue={text}
          value={text}
          width={100}
          min={0}
          max={1000000}
          onChange={(val) => onChangePriceSale(val, record)}
          disabled={isPending}
        />
      )
    },
    {
      title: esES.SALE.PRODUCT.EXPIRATION,
      dataIndex: 'expiration',
      key: 'expiration',
      render: (expireDate) => renderExpiration(expireDate)
    },
    {
      title: esES.SALE.PRODUCT.DETAIL,
      dataIndex: 'detail',
      key: 'detail',
      render: (text, record) => renderDetail(record)
    },
    {
      title: esES.SALE.PRODUCT.TOTAL,
      dataIndex: 'total',
      key: 'total',
      render: (value) => (
        <Button block type="primary" ghost>
          {value}
        </Button>
      )
    },
    {
      title: esES.SALE.PRODUCT.REMOVE,
      dataIndex: 'action',
      key: 'action',
      width: 60,
      render: (text, record) => (
        <ButtonGroup>
          <Tooltip placement="right" title="Quitar">
            <Button 
              size="small" 
              onClick={() => onClickMinus(record)}
              type="danger"
              disabled={isPending}
            >
              <MinusOutlined />
            </Button>
          </Tooltip>
        </ButtonGroup>
      )
    }
  ];

  function onChangeQuantity(val, record) {
    const quantity = !isNaN(parseFloat(val)) ? parseFloat(val) : 0;
    const total = quantity * record.salePrice;
    const values = { quantity, total };

    // Actualización optimista
    setOptimisticValues(record, values);
    props.updateProductSelected(record, values);
  }

  function onChangePriceSale(val, record) {
    const salePrice = !isNaN(parseFloat(val)) ? parseFloat(val) : 0;
    const total = record.quantity * salePrice;
    const values = { salePrice, total };

    // Actualización optimista
    setOptimisticValues(record, values);
    props.updateProductSelected(record, values);
  }

  function setOptimisticValues(record, values) {
    const updatedProduct = { ...record, ...values };
    setOptimisticProducts(updatedProduct);
  }

  function onClickMinus(selected) {
    if (selected && typeof props.removeSelectedProduct === 'function') {
      props.removeSelectedProduct(selected);
    }
  }

  function closeDescriptionModal() {
    setVisibleProductDesc(false);
  }

  return (
    <Layout>
      <Content>
        {error && <div className="error-message">{error}</div>}
        <Table 
          className="sale-product-list-table"
          dataSource={optimisticProducts}
          rowKey="id"
          columns={columns} 
          size="small"
          pagination={false}
          scroll={{ y: 380 }}
          loading={isPending}
        />
        <SaleProductsDetailModal 
          visible={visibleProductDesc} 
          product={selectedProduct}
          onClose={closeDescriptionModal}
        />
      </Content>
    </Layout>
  );
}