import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { 
  Row, Col, Input, Button, Modal, 
  Tooltip, message, Form, Select, 
  InputNumber, Spin 
} from 'antd';
import { 
  FilePdfOutlined, 
  DollarOutlined, 
  PrinterOutlined 
} from '@ant-design/icons';
import equal from 'fast-deep-equal';
import esES from './../../assets/i18n/es_ES.json';
import PaymentPdfTemplate from './../payment-component/payment-pdf-template';
import { thousands_separators } from '../common/r-util';
import RTable from '../common/r-table';
import './payment-order-modal.css';

const TIME_DISPLAY_SUCCESS_MESSAGES = 1;
const TIME_DISPLAY_FAIL_MESSAGES = 5;

const { Option } = Select;
const { TextArea } = Input;

// Opciones de tipo de pago
const PAYMENT_TYPES = [
  { value: 'Efectivo', label: 'Efectivo' },
  { value: 'Cheque', label: 'Cheque' },
  { value: 'Deposito', label: 'Deposito' }
];

const PaymentOrderModal = ({
  visible,
  paymentData,
  payments = [],
  response,
  loading = false,
  onFetchAllPaymentsByOrder,
  onSavePay,
  handlerPaymentOrderModal
}) => {
  // Estados locales
  const [modalVisible, setModalVisible] = useState(false);
  const [pageSizeOrder, setPageSizeOrder] = useState(5);
  const [pageSizePayment, setPageSizePayment] = useState(5);
  const [localLoading, setLocalLoading] = useState(false);
  const [orderId, setOrderId] = useState(undefined);
  const [amount, setAmount] = useState(undefined);
  const [type, setType] = useState(undefined);
  const [observation, setObservation] = useState(undefined);
  const [hasPayments, setHasPayments] = useState(false);

  // Referencias
  const [form] = Form.useForm();
  const prevPropsRef = useRef({});

  // Columnas de la tabla de pagos memoizadas
  const columnsPayments = useMemo(() => [
    {
      title: esES.PAYMENT.ID,
      column: 'id',
      isKey: true
    },
    {
      title: esES.PAYMENT.AMOUNT,
      column: 'amount',
      sorter: true
    },
    {
      title: esES.PAYMENT.DATE,
      column: 'date',
      sorter: true,
      date: true
    },
    {
      title: esES.PAYMENT.TIME,
      column: 'time',
    },
    {
      title: esES.PAYMENT.TYPE,
      column: 'type',
    },
    {
      title: esES.PAYMENT.OBSERVATION,
      column: 'observation',
      nullable: true,
    },
    {
      title: esES.TABLE.OPERATION,
      custom: true
    }
  ], []);

  // Función para mostrar mensajes de respuesta
  const displayResponseMessage = useCallback((response) => {
    if (!response) return;

    switch (response.status) {
      case 200:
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
  }, []);

  // Efecto para manejar cambios en visible
  useEffect(() => {
    if (!equal(visible, prevPropsRef.current.visible)) {
      setModalVisible(visible);

      if (visible && paymentData?.orderId) {
        setOrderId(paymentData.orderId);
        onFetchAllPaymentsByOrder?.(paymentData.orderId);
      }
    }
    prevPropsRef.current.visible = visible;
  }, [visible, paymentData, onFetchAllPaymentsByOrder]);

  // Efecto para manejar cambios en response
  useEffect(() => {
    if (!equal(response, prevPropsRef.current.response)) {
      displayResponseMessage(response);
    }
    prevPropsRef.current.response = response;
  }, [response, displayResponseMessage]);

  // Efecto para manejar cambios en loading
  useEffect(() => {
    if (!equal(loading, prevPropsRef.current.loading)) {
      setLocalLoading(loading);
    }
    prevPropsRef.current.loading = loading;
  }, [loading]);

  // Efecto para manejar cambios en payments
  useEffect(() => {
    if (!equal(payments, prevPropsRef.current.payments)) {
      setHasPayments(payments && payments.length > 0);
    }
    prevPropsRef.current.payments = payments;
  }, [payments]);

  // Componente personalizado para las celdas de acciones
  const customCellPays = useCallback((value) => (
    <Button.Group>
      <Tooltip placement="left" title={esES.PAYMENT.PRINT}>
        <Button 
          ghost 
          type="primary" 
          onClick={() => onClickPrint(value)}
          icon={<FilePdfOutlined />}
        />
      </Tooltip>
    </Button.Group>
  ), []);

  // Manejadores de eventos
  const handleInputValue = useCallback((event) => {
    const { name, value } = event.target;
    if (name === 'observation') {
      setObservation(value);
    }
  }, []);

  const handleReset = useCallback(() => {
    setAmount(undefined);
    setType(undefined);
    setObservation(undefined);
    form.resetFields();
  }, [form]);

  const onChangeType = useCallback((value) => {
    setType(value);
  }, []);

  const onChangeAmount = useCallback((value) => {
    setAmount(value);
  }, []);

  // Función para guardar pago
  const onSavePay = useCallback(async (event) => {
    event?.preventDefault();
    
    if (!onSavePay || typeof onSavePay !== 'function') return;

    try {
      const values = await form.validateFields();
      
      if (!paymentData) return;

      const { client, userCode, orderId, branchId, userInitials } = paymentData;
      const newPay = {
        client,
        userCode,
        idOrder: orderId,
        idBranch: branchId,
        amount,
        type,
        userInitials,
        observation
      };

      onSavePay(newPay, true);
      handleReset();
    } catch (error) {
      console.error('Error validating form:', error);
    }
  }, [form, paymentData, amount, type, observation, onSavePay, handleReset]);

  // Función para imprimir un pago individual
  const onClickPrint = useCallback(async (paymentOrder) => {
    if (!paymentData || !paymentOrder) return;

    try {
      const client = { fullname: paymentData.clientFullName };
      const order = { 
        id: paymentData.orderId,
        lastPrice: paymentData.lastPrice,
        works: paymentData.works
      };

      await generatePdfTemplate(client, order, [paymentOrder], true);
    } catch (error) {
      console.error('Error generating PDF:', error);
      message.error('Error al generar el PDF');
    }
  }, [paymentData]);

  // Función para imprimir todos los pagos
  const onClickPrintAll = useCallback(async () => {
    if (!paymentData) return;

    try {
      const client = { fullname: paymentData.clientFullName };
      const order = { 
        id: paymentData.orderId,
        lastPrice: paymentData.lastPrice,
        works: paymentData.works
      };

      await generatePdfTemplate(client, order, payments, false);
    } catch (error) {
      console.error('Error generating PDF:', error);
      message.error('Error al generar el PDF');
    }
  }, [paymentData, payments]);

  // Función para generar template PDF
  const generatePdfTemplate = useCallback(async (client, order, pays, isSingle = false) => {
    if (!client || !order || !pays) return;

    try {
      const userName = paymentData?.userFullName || '';
      const template = new PaymentPdfTemplate(userName, client, order, pays, isSingle);
      await template.generatePdf('open');
    } catch (error) {
      console.error('Error creating PDF template:', error);
      throw error;
    }
  }, [paymentData]);

  // Calcular totales para el footer
  const footerPayment = useMemo(() => {
    let total = 0;
    let debt = 0;

    if (payments && Array.isArray(payments)) {
      total = payments.reduce((sum, payment) => sum + (payment.amount || 0), 0);
    }

    if (paymentData && !isNaN(paymentData.lastPrice) && total > 0) {
      debt = paymentData.lastPrice - total;
    }

    return `${esES.PAYMENT.TOTAL_PAY}: ${thousands_separators(total)} | ${esES.PAYMENT.TOTAL_DEBT}: ${thousands_separators(debt)}`;
  }, [payments, paymentData]);

  // Función para cancelar modal
  const onCancelModal = useCallback(() => {
    if (typeof handlerPaymentOrderModal === 'function') {
      handlerPaymentOrderModal(false);
    }
  }, [handlerPaymentOrderModal]);

  // Validación de campos
  const formRules = {
    amount: [
      { required: true, message: esES.PAYMENT.MESSAGE_EMPTY_FIELD },
      { type: 'number', min: 0.01, message: 'El monto debe ser mayor a 0' }
    ],
    type: [
      { required: true, message: esES.PAYMENT.MESSAGE_EMPTY_FIELD }
    ]
  };

  return (
    <Modal
      title={`${esES.ORDER.MODAL.TITLE_PAY_ORDER}: ${orderId || ''}`}
      open={modalVisible}
      onCancel={onCancelModal}
      destroyOnClose
      width={800}
      footer={[
        <Button key="close" onClick={onCancelModal}>
          {esES.ORDER.MODAL.BUTTONS.CLOSE}
        </Button>
      ]}
    >
      <Row justify="center" align="middle">
        <Col span={24}>
          <Form form={form} onFinish={onSavePay} layout="vertical">
            <Row justify="center" align="middle" gutter={[8, 8]}>
              <Col span={12}>
                <Form.Item
                  name="amount"
                  rules={formRules.amount}
                  initialValue={amount}
                >
                  <InputNumber
                    name="amount"
                    autoFocus
                    style={{ width: '100%' }}
                    onChange={onChangeAmount}
                    placeholder={esES.PAYMENT.AMOUNT}
                    precision={2}
                    min={0}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="type"
                  rules={formRules.type}
                  initialValue={type}
                >
                  <Select
                    showSearch
                    allowClear
                    placeholder={esES.PAYMENT.TYPE}
                    optionFilterProp="children"
                    onChange={onChangeType}
                  >
                    {PAYMENT_TYPES.map(option => (
                      <Option key={option.value} value={option.value}>
                        {option.label}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
            </Row>
            <Form.Item
              name="observation"
              initialValue={observation}
            >
              <TextArea
                rows={2}
                onChange={handleInputValue}
                placeholder={esES.PAYMENT.OBSERVATION}
                name="observation"
                maxLength={500}
                showCount
              />
            </Form.Item>
            <Form.Item>
              <Button
                loading={localLoading}
                type="primary"
                size="large"
                block
                htmlType="submit"
                icon={<DollarOutlined />}
              >
                {esES.PAYMENT.DO_PAYMENT}
              </Button>
            </Form.Item>
          </Form>
        </Col>
      </Row>

      <Row justify="center" gutter={[8, 8]}>
        <Col span={24}>
          <Spin tip={esES.TABLE.SPINNER} spinning={localLoading}>
            <RTable
              pageSize={pageSizePayment}
              columns={columnsPayments}
              datasources={payments}
              custom={customCellPays}
              footer={footerPayment}
            />
          </Spin>
        </Col>
      </Row>

      <Row gutter={[8, 8]}>
        <Col>
          <Tooltip
            placement="right"
            title={hasPayments ? esES.PAYMENT.PRINT_ALL : esES.PAYMENT.NO_PRINT_DATA}
          >
            <Button
              type="primary"
              ghost
              onClick={onClickPrintAll}
              disabled={!hasPayments}
              icon={<PrinterOutlined />}
            >
              Imprimir Todo
            </Button>
          </Tooltip>
        </Col>
      </Row>
    </Modal>
  );
};

export default PaymentOrderModal;