import React, { useState, useEffect } from 'react';
import { Button, message, Layout } from 'antd';
import { CheckOutlined } from '@ant-design/icons';
import SaleProductConfirmModal from './sale-products-confirm-modal';
import equal from 'fast-deep-equal';
import './sale-products-confirm.css';

const TIME_DISPLAY_SUCCESS_MESSAGES = 1;
const TIME_DISPLAY_FAIL_MESSAGES = 5;

const { Content } = Layout;

const SaleProductConfirm = ({ visible, response, loading: propLoading, clients, price }) => {
  const [visibleModalConfirm, setVisibleModalConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [detail, setDetail] = useState(undefined);

  useEffect(() => {
    setLoading(true);
  }, []);

  useEffect(() => {
    if (!equal(visible, prevVisible)) {
      setVisible(visible);
    }
  }, [visible]);

  useEffect(() => {
    if (response) {
      displayResponseMessage(response);
    }
  }, [response]);

  useEffect(() => {
    setLoading(propLoading);
  }, [propLoading]);

  const displayResponseMessage = (response) => {
    switch(response.status) {
      case 200:
        message.success(response.message, TIME_DISPLAY_SUCCESS_MESSAGES);
        break;
      case 201:
        message.success(response.message, TIME_DISPLAY_SUCCESS_MESSAGES);
        break;
      case 204:
        message.warning(response.message, TIME_DISPLAY_SUCCESS_MESSAGES);
        break;
      case 401:
        message.warning(response.message, TIME_DISPLAY_FAIL_MESSAGES);
        break;
      default:
        message.error(response.message, TIME_DISPLAY_FAIL_MESSAGES);
        break;
    }
  };

  const displayConfirmModal = () => {
    setVisibleModalConfirm(true);
  };

  const closeConfirmModal = () => {
    setVisibleModalConfirm(false);
  };

  return (
    <Layout>
      <Content>
        <Button 
          type="primary" 
          size="large" 
          block 
          onClick={displayConfirmModal}
          loading={loading}
        >
          <CheckOutlined />
          Registrar Venta
        </Button>
        <SaleProductConfirmModal 
          clients={clients}
          price={price}
          visible={visibleModalConfirm}
          onClose={closeConfirmModal}
        />
      </Content>
    </Layout>
  );
};

export default SaleProductConfirm;