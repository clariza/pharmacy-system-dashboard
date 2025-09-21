import { useState, useEffect, useContext } from 'react';
import { Button, Modal, Tabs, Spin, Card } from 'antd';
import { 
  ReadOutlined, 
  ShoppingCartOutlined, 
  SwapOutlined, 
  CloseOutlined 
} from '@ant-design/icons';
import SalesProductTab from './SalesProductTab';
import TransfersProductTab from './TransfersProductTab';
import DescriptionProductTab from './DescriptionProductTab';
import SaleContext from '../sale-products-context';
import esES from './esES.json';
import './SaleProductsDetailModal.css';

const SaleProductDetailModal = (props) => {
  const { 
    onFetchProductAvailabilityByWarehouse, 
    onFetchSalesByProduct,
    onFetchTransfersByProduct,
    loading
  } = useContext(SaleContext);

  const [currentTab, setCurrentTab] = useState('description-product-tab');
  const [warehouseAvailability, setWarehouseAvailability] = useState([]);
  const [salesProduct, setSalesProduct] = useState([]);
  const [transfersProduct, setTransfersProduct] = useState([]);

  useEffect(() => {
    if (props.visible && props.product?.id) {
      const fetchData = async () => {
        try {
          const [availabilityResult, salesResult, transfersResult] = await Promise.all([
            onFetchProductAvailabilityByWarehouse(props.product.id),
            onFetchSalesByProduct(props.product.id),
            onFetchTransfersByProduct(props.product.id)
          ]);

          setWarehouseAvailability(availabilityResult?.warehousesAvailability || []);
          setSalesProduct(salesResult?.salesProduct || []);
          setTransfersProduct(transfersResult?.transfersProduct || []);
        } catch (error) {
          console.error('Error fetching product details:', error);
        }
      };

      fetchData();
    }
  }, [props.visible, props.product?.id]);

  const handleCancelModal = () => {
    if (typeof props.onClose === 'function') {
      props.onClose();
    }
  };

  const handleChangeTab = (value) => {
    setCurrentTab(value);
  };

  const tabItems = [
    {
      key: 'description-product-tab',
      label: (
        <span>
          <ReadOutlined />
          {esES.SALES.DESCRIPTION_PRODUCT}
        </span>
      ),
      children: (
        <DescriptionProductTab 
          product={props.product}
          warehouseAvailability={warehouseAvailability}
        />
      )
    },
    {
      key: 'sales-product-tab',
      label: (
        <span>
          <ShoppingCartOutlined />
          {esES.SALES.SALES_PRODUCT}
        </span>
      ),
      children: <SalesProductTab salesProduct={salesProduct} />
    },
    {
      key: 'transfers-product-tab',
      label: (
        <span>
          <SwapOutlined />
          {esES.SALES.TRANSFERS_PRODUCT}
        </span>
      ),
      children: <TransfersProductTab transfersProduct={transfersProduct} />
    }
  ];

  return (
    <Modal
      title={props.product ? props.product.name : ''}
      open={props.visible}
      destroyOnClose
      onCancel={handleCancelModal}
      className="container-sale-products-detail-modal"
      footer={[
        <Button key="ok" onClick={handleCancelModal}>
          OK
        </Button>
      ]}
      width={800}
      centered
      closeIcon={<CloseOutlined />}
    >
      {props.product && (
        <Spin spinning={loading} tip={esES.SALES.LOADING}>
          <Card 
            bordered={false}
            className="product-detail-card"
            bodyStyle={{ padding: 0 }}
          >
            <Tabs 
              onChange={handleChangeTab}
              activeKey={currentTab}
              className="container-sales-product-description-tabs"
              items={tabItems}
              type="card"
            />
          </Card>
        </Spin>
      )}
    </Modal>
  );
};

export default SaleProductDetailModal;