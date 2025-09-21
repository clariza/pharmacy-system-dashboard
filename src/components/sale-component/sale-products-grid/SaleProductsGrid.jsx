import { useState } from 'react';
import { Table, Layout, Tag, Card, Button, Space } from 'antd';
import { EyeOutlined, CalendarOutlined } from '@ant-design/icons';
import SaleProductsDetailModal from './SaleProductsDetailModal';
import { getExpireColor } from '../../common/r-util';
import moment from 'moment';
import './sale-products-grid.css';

const { Content } = Layout;

const SaleProductsGrid = (props) => {
  const [visibleProductDesc, setVisibleProductDesc] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState({});

  const handleClickProduct = (product) => {
    setVisibleProductDesc(true);
    setSelectedProduct(product);
  };

  const closeDescriptionModal = () => {
    setVisibleProductDesc(false);
  };

  const renderExpiration = (expireDate) => {
    if (expireDate) {
      return (
        <Tag 
          color={getExpireColor(moment, expireDate)}
          icon={<CalendarOutlined />}
        >
          {moment(new Date(expireDate)).format('MMMM, YYYY').toUpperCase()}
        </Tag>
      );
    }

    return <span style={{ color: '#d9d9d9' }}>Sin fecha</span>;
  };

  const columns = [
    {
      title: 'Nombre',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <Button 
          type="link" 
          onClick={() => handleClickProduct(record)}
          style={{ padding: 0, height: 'auto' }}
        >
          {text}
        </Button>
      )
    }, 
    {
      title: 'Disponible',
      dataIndex: 'availability',
      key: 'availability',
      render: (availability) => (
        <Tag color={availability > 0 ? 'green' : 'red'}>
          {availability} unidades
        </Tag>
      )
    }, 
    {
      title: 'Expira',
      dataIndex: 'expiration',
      key: 'expiration',
      render: (expireDate) => renderExpiration(expireDate)
    }, 
    {
      title: 'Precio Venta',
      dataIndex: 'salePrice',
      key: 'salePrice',
      render: (price) => (
        <span style={{ fontWeight: 'bold' }}>
          Bs. {parseFloat(price || 0).toFixed(2)}
        </span>
      )
    }, 
    {
      title: 'Principio Activo',
      dataIndex: 'active',
      key: 'active',
      render: (active) => (
        <Tag color={active ? 'blue' : 'default'}>
          {active ? 'Activo' : 'Inactivo'}
        </Tag>
      )
    },
    {
      title: 'Acciones',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button 
            type="primary" 
            size="small" 
            icon={<EyeOutlined />}
            onClick={() => handleClickProduct(record)}
          >
            Detalles
          </Button>
        </Space>
      )
    }
  ];

  return (
    <Layout>
      <Content>
        <Card 
          title="Productos Disponibles" 
          bordered={false}
          className="products-grid-card"
        >
          <Table 
            columns={columns} 
            rowKey="id"
            dataSource={props.products} 
            scroll={{ y: 400, x: 800 }}
            className="sale-products-table"
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) => 
                `${range[0]}-${range[1]} de ${total} productos`,
            }}
            size="middle"
          />
          <SaleProductsDetailModal 
            visible={visibleProductDesc} 
            product={selectedProduct}
            onClose={closeDescriptionModal}
          />
        </Card>
      </Content>
    </Layout>
  );
};

export default SaleProductsGrid;