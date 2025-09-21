import { useState } from 'react';
import { Row, Col, Modal, Button } from 'antd';
import { DollarOutlined } from '@ant-design/icons';
import SaleProductDiscount from './../sale-products-discount/SalerProductDiscount';
import SaleProductsDetailForm from './../sale-products-detail-form/SaleProductsDetailForm';
import ExchangeCalculate from '../ExchangeCalculate/ExchangeCalculate';
import './SaleConfirmModal.css';

export default function SaleProductModal(props) {
  const [discountEnabled, setDiscountEnabled] = useState(false);

  function onCancelModal() {
    props.onClose?.();
  }

  function onSaveSale() {
    props.onSaveSale?.();
  }

  return (
    <Modal
      className="sale-confirm-modal"
      title="Registrar Venta"
      cancelText="Cancelar"
      open={props.visible}
      destroyOnClose={true}
      onCancel={onCancelModal}
      footer={[]}
    >
      <Row>
        <Col span={24}>
          <SaleProductsDetailForm
            onSetEnabledDiscount={() => setDiscountEnabled(true)}
            updateSaleData={props.updateSaleData}
          />
        </Col>
      </Row>
      <Row>
        <Col span={24}>
          <SaleProductDiscount
            discountPercentage={props.discountPercentage}
            price={props.totalPrice}
            isDiscountEnabled={discountEnabled}
            updateSaleData={props.updateSaleData}
          />
        </Col>
      </Row>
      <Row>
        <Col span={24}>
          <ExchangeCalculate price={props.finalPrice} />
        </Col>
      </Row>
      <Row>
        <Col span={24}>
          <Button
            loading={props.loading}
            type="primary"
            block
            size="large"
            onClick={onSaveSale}
          >
            <DollarOutlined />
            REALIZAR VENTA
          </Button>
        </Col>
      </Row>
    </Modal>
  );
}