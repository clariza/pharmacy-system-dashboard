import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Form, Button, Card, Row, Col, AutoComplete, 
  Spin, Tooltip, Drawer, message, 
  Input, Popover } from 'antd';
import { 
  FileOutlined, 
  SearchOutlined, 
  DollarOutlined, 
  PrinterOutlined 
} from '@ant-design/icons';
import equal from 'fast-deep-equal';
import PaymentForm from './payment-form';
import PaymentPdfTemplate from './payment-pdf-template';
import esES from '../../assets/i18n/es_ES.json';
import { thousands_separators } from '../common/r-util';
import './payment-composed.css';
import RTable from '../common/r-table';

import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";

// Configuración segura de pdfMake
if (pdfFonts && pdfFonts.pdfMake && pdfFonts.pdfMake.vfs) {
  pdfMake.vfs = pdfFonts.pdfMake.vfs;
} else if (pdfFonts.vfs) {
  pdfMake.vfs = pdfFonts.vfs;
} else {
  // Fallback para versiones más nuevas de pdfmake
  const vfs = pdfFonts.default?.vfs || pdfFonts;
  if (vfs && typeof vfs === 'object') {
    pdfMake.vfs = vfs;
  }
}

const { Option } = AutoComplete;
const MAX_LENGTH_FILTER = 50;
const TIME_DISPLAY_SUCCESS_MESSAGES = 1;
const TIME_DISPLAY_FAIL_MESSAGES = 5;

// Función para obtener usuario desde localStorage de forma segura
const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem('user') || '{}');
  } catch {
    return {};
  }
};

const PaymentComposed = ({ 
  response, 
  loading = false, 
  clients = [], 
  ordersClient = [], 
  payments = [],
  onFetchAllClient,
  onFetchOrdersByClient,
  onFetchAllPaymentsByOrder,
  onSavePay
}) => {
  const [form] = Form.useForm();
  const USER = useMemo(() => getUser(), []);

  // Estados principales
  const [client, setClient] = useState({
    id: '',
    fullname: undefined,
    document: undefined,
    phone: undefined
  });

  const [state, setState] = useState({
    isClientSelected: false,
    selectedOrder: undefined,
    isDrawerVisible: false,
    isDisableNewButton: true,
    selectedRowKeys: [],
    pageSizeOrder: 5,
    pageSizePayment: 5,
    displayWorkPopover: false,
  });

  const [clientsData, setClientsData] = useState([]);
  const [clientsFormatted, setClientsFormatted] = useState([]);
  const [ordersFormatted, setOrdersFormatted] = useState([]);
  const [paymentsFormatted, setPaymentsFormatted] = useState([]);

  // Configuración de columnas
  const columnsOrders = useMemo(() => [{
    title: esES.ORDER.CODE,
    column: 'id',
    sorter: true,
    search: true,
    isKey: true
  }, {
    title: esES.ORDER.DATE,
    column: 'date',
    sorter: true,
    date: true
  }, {
    title: esES.ORDER.STATUS,
    column: 'status',
    sorter: true,
  }, {
    title: esES.ORDER.INITIAL_PRICE,
    column: 'initialPrice',
    sorter: true
  }, {
    title: esES.ORDER.DISCOUNT_MONEY,
    column: 'discount',
    sorter: true,
  }, {
    title: esES.ORDER.TOTAL,
    column: 'lastPrice',
    sorter: true
  }, {
    title: esES.ORDER.WORKS,
    column: 'works',
    custom: true
  }], []);

  const columnsPayments = useMemo(() => [{
    title: esES.PAYMENT.ID,
    column: 'id',
    isKey: true,
  }, {
    title: esES.PAYMENT.AMOUNT,
    column: 'amount',
    sorter: true
  }, {
    title: esES.PAYMENT.DATE,
    column: 'date',
    sorter: true,
    date: true
  }, {
    title: esES.PAYMENT.TIME,
    column: 'time',
  }, {
    title: esES.PAYMENT.TYPE,
    column: 'type',
  }, {
    title: esES.PAYMENT.OBSERVATION,
    column: 'observation',
    nullable: true,
    search: true,
  }, {
    title: esES.TABLE.OPERATION,
    custom: true
  }], []);

  // Función para mostrar mensajes de respuesta
  const displayResponseMessage = useCallback((response) => {
    if (!response) return;
    
    switch(response.status) {
      case 200:
      case 201:
        message.success(response.message, TIME_DISPLAY_SUCCESS_MESSAGES);
        break;
      case 204:
      case 401:
        message.warning(response.message, response.status === 204 ? TIME_DISPLAY_SUCCESS_MESSAGES : TIME_DISPLAY_FAIL_MESSAGES);
        break;
      default:
        message.error(response.message, TIME_DISPLAY_FAIL_MESSAGES);
        break;
    }
  }, []);

  // Formateo de datos
  const formatClients = useCallback(() => {
    if (!clients || !Array.isArray(clients) || clients.length === 0) return;
    
    const result = clients.map(client => ({
      id: client.code,
      fullname: `${client.firstname} ${client.lastname}`,
      document: client.document?.toString() || undefined,
      phone: client.phone,
    }));

    setClientsFormatted(result);
  }, [clients]);

  const formatOrders = useCallback(() => {
    if (!ordersClient || !Array.isArray(ordersClient)) {
      setOrdersFormatted([]);
      return;
    }
    setOrdersFormatted([...ordersClient]);
  }, [ordersClient]);

  const formatPayments = useCallback(() => {
    if (!payments || !Array.isArray(payments)) {
      setPaymentsFormatted([]);
      return;
    }
    setPaymentsFormatted([...payments]);
  }, [payments]);

  // Efectos
  useEffect(() => {
    displayResponseMessage(response);
  }, [response, displayResponseMessage]);

  useEffect(() => {
    formatClients();
  }, [formatClients]);

  useEffect(() => {
    if (!equal(ordersClient, ordersFormatted) || 
        (ordersFormatted.length === 0 && 
         ordersClient.length > 0 && 
         state.isClientSelected && 
         !loading)) {
      formatOrders();
    }
  }, [ordersClient, state.isClientSelected, loading, formatOrders, ordersFormatted]);

  useEffect(() => {
    if (!equal(payments, paymentsFormatted) || 
        (paymentsFormatted.length === 0 && 
         payments.length > 0 && 
         state.selectedOrder && 
         !loading)) {
      formatPayments();
    }
  }, [payments, state.selectedOrder, loading, formatPayments, paymentsFormatted]);

  useEffect(() => {
    onFetchAllClient?.();
  }, [onFetchAllClient]);

  // Handlers
  const showDrawer = useCallback(() => {
    setState(prev => ({ ...prev, isDrawerVisible: true }));
  }, []);

  const onCloseDrawer = useCallback(() => {
    setState(prev => ({ ...prev, isDrawerVisible: false }));
  }, []);

  const onSelectClient = useCallback((selected) => {
    const result = clientsData.filter(data => data.id === selected);
    if (result && Array.isArray(result) && result.length > 0) {
      clearFields();
      const selectedClient = result[0];
      setClient(selectedClient);
    } else if (selected && selected.target) {
      setClient(prev => ({
        ...prev,
        [selected.target.name]: selected.target.value
      }));
    }

    if (selected) {
      setState(prev => ({ ...prev, isClientSelected: true }));
      onFetchOrdersByClient?.(selected);
    }
  }, [clientsData]);

  const onSearchByName = useCallback((searchName) => {
    if (!searchName) return;
    
    const result = clientsFormatted.filter(client => 
      client.fullname.toLowerCase().indexOf(searchName.toLowerCase()) !== -1
    );
    
    const limitedResult = result.length > MAX_LENGTH_FILTER 
      ? result.slice(0, MAX_LENGTH_FILTER) 
      : result;
    
    setClientsData(limitedResult);
  }, [clientsFormatted]);

  const onSearchByDocument = useCallback((searchDocument) => {
    if (!searchDocument) return;
    
    const result = clientsFormatted.filter(client => 
      client.document?.startsWith(searchDocument)
    );
    
    const limitedResult = result.length > MAX_LENGTH_FILTER 
      ? result.slice(0, MAX_LENGTH_FILTER) 
      : result;
    
    setClientsData(limitedResult);
  }, [clientsFormatted]);

  const onChangeFullname = useCallback((value) => {
    if (!value) {
      clearFields();
    } else {
      const reg = /^\d+-[a-zA-Z]+-[a-zA-Z]+$/;
      if (!reg.test(value)) {
        setClient(prev => ({ ...prev, fullname: value }));
      }
    }
  }, []);

  const onChangeDocument = useCallback((value) => {
    if (!value) {
      clearFields();
    } else {
      const reg = /^\d+-[a-zA-Z]+-[a-zA-Z]+$/;
      if (!reg.test(value)) {
        setClient(prev => ({ ...prev, document: value }));
      }
    }
  }, []);

  const onRowOrderSelection = useCallback((selectedRowKeys) => {
    if (selectedRowKeys && Array.isArray(selectedRowKeys) && selectedRowKeys.length > 0) {
      setState(prev => ({ 
        ...prev,
        selectedOrder: selectedRowKeys[0], 
        isDisableNewButton: false,
        selectedRowKeys
      }));

      onFetchAllPaymentsByOrder?.(selectedRowKeys[0]);
    }
  }, [onFetchAllPaymentsByOrder]);

  const onClickWorkNumber = useCallback((visible) => {
    setState(prev => ({ ...prev, displayWorkPopover: visible }));
  }, []);

  const onSavePayment = useCallback((newPayment) => {
    onSavePay?.(newPayment, true);
  }, [onSavePay]);

  const onClickPrint = useCallback((pay) => {
    const order = ordersFormatted.find(order => order.id === state.selectedOrder);
    generatePdfTemplate(client, order, [pay], true);
  }, [ordersFormatted, state.selectedOrder, client]);

  const onClickPrintAll = useCallback(() => {
    const order = ordersFormatted.find(order => order.id === state.selectedOrder);
    generatePdfTemplate(client, order, paymentsFormatted, false);
  }, [ordersFormatted, state.selectedOrder, client, paymentsFormatted]);

  const generatePdfTemplate = useCallback((client, order, pays, isSingle) => {
    if (client && order && pays) {
      const userName = `${USER.firstName || ''} ${USER.lastName || ''}`.trim();
      const template = new PaymentPdfTemplate(userName, client, order, pays, isSingle);
      pdfMake.createPdf(template.docDefinition).open();
    }
  }, [USER]);

  const clearFields = useCallback(() => {
    const emptyClient = { 
      id: '', 
      fullname: undefined, 
      document: undefined, 
      phone: undefined 
    };
    
    setClient(emptyClient);
    form.resetFields();
    setState(prev => ({
      ...prev,
      isDisableNewButton: true, 
      isClientSelected: false, 
      selectedOrder: undefined,
      selectedRowKeys: []
    }));
    setOrdersFormatted([]);
    setPaymentsFormatted([]);
  }, [form]);

  // Componentes personalizados
  const customCellPays = useCallback((value) => (
    <Button.Group>
      <Tooltip placement="left" title={esES.PAYMENT.PRINT}>
        <Button ghost type="primary" onClick={() => onClickPrint(value)}>
          <FileOutlined />
        </Button>
      </Tooltip>
    </Button.Group>
  ), [onClickPrint]);

  const customCell = useCallback((record) => {
    const text = record.works;
    const worksCount = (text.match(/\(/g) || []).length;
    
    return (
      <div className="button-group-actions">
        <Popover 
          content={text} 
          title={esES.PAYMENT.WORKS_ORDER} 
          trigger="click" 
          onOpenChange={onClickWorkNumber}
        >
          <Button type="link">{worksCount}</Button>
        </Popover>
      </div>
    );
  }, [onClickWorkNumber]);

  const getFooterPayment = useCallback(() => {
    const total = paymentsFormatted.reduce((sum, payment) => sum + payment.amount, 0);
    let debt = 0;

    if (state.selectedOrder) {
      const order = ordersFormatted.find(order => order.id === state.selectedOrder);
      if (order?.lastPrice) {
        debt = order.lastPrice - total;
      }
    }

    return `${esES.PAYMENT.TOTAL_PAY}: ${thousands_separators(total)} | ${esES.PAYMENT.TOTAL_DEBT}: ${thousands_separators(debt)}`;
  }, [paymentsFormatted, state.selectedOrder, ordersFormatted]);

  // Opciones para AutoComplete
  const optionsClientName = useMemo(() => 
    clientsData.map(client => (
      <Option key={client.id}>{client.fullname}</Option>
    )), [clientsData]
  );

  const optionsDocument = useMemo(() => 
    clientsData.map(client => (
      <Option key={client.id}>
        {client.document} <em>{client.fullname}</em>
      </Option>
    )), [clientsData]
  );

  const rowOrderSelection = useMemo(() => ({
    type: 'radio',
    selectedRowKeys: state.selectedRowKeys,
    onChange: onRowOrderSelection
  }), [state.selectedRowKeys, onRowOrderSelection]);

  return (
    <Card title={esES.PAYMENT.PAYMENTS_ORDER}>
      <Row gutter={[24, 24]}>
        <Col xs={24} sm={24} md={24} lg={24} xl={7} xxl={4}>
          <Form form={form} layout="inline">
            <Row>
              <Col xs={24} sm={24} md={24} lg={24} xl={24}>
                <Form.Item name="name" initialValue={client.fullname}>
                  <AutoComplete 
                    className="pay-search-field-client-form" 
                    autoFocus
                    allowClear
                    onSearch={onSearchByName}
                    onSelect={onSelectClient}
                    onChange={onChangeFullname}
                    options={clientsData.map(client => ({ 
                      value: client.id, 
                      label: client.fullname 
                    }))}
                    placeholder={esES.PAYMENT.CLIENT_NAME}
                  >
                    <Input prefix={<SearchOutlined />} />
                  </AutoComplete>
                </Form.Item>
              </Col>
            </Row>
            <Row>
              <Col xs={24} sm={24} md={24} lg={24} xl={24}>
                <Form.Item name="document" initialValue={client.document}>
                  <AutoComplete 
                    className="pay-search-field-client-form" 
                    allowClear
                    onSearch={onSearchByDocument}
                    onSelect={onSelectClient} 
                    onChange={onChangeDocument}
                    options={clientsData.map(client => ({ 
                      value: client.id, 
                      label: `${client.document} ${client.fullname}` 
                    }))}
                    placeholder={esES.PAYMENT.CLIENT_DOCUMENT}
                  >
                    <Input prefix={<SearchOutlined />} />
                  </AutoComplete>
                </Form.Item>
              </Col>
            </Row>
            <Row>
              <Col xs={24} sm={24} md={24} lg={24} xl={24}>
                <Form.Item name="phone" initialValue={client.phone}>
                  <Input 
                    className="pay-search-field-client-form" 
                    readOnly 
                    placeholder={esES.PAYMENT.CLIENT_PHONE}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Row>
              <Col xs={24} sm={24} md={24} lg={24} xl={24}>
                <Form.Item name="id" initialValue={client.id}>
                  <Input 
                    className="pay-search-field-client-form" 
                    readOnly 
                    placeholder={esES.PAYMENT.CLIENT_CODE}
                  />
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </Col>
        <Col xs={24} sm={24} md={24} lg={24} xl={17} xxl={20}>
          {ordersFormatted?.length > 0 && (
            <label className='select-order-to-see-payment'>
              {esES.PAYMENT.SHOULD_ORDER_SELECTED}
            </label>
          )}
          <Spin tip={esES.TABLE.SPINNER} spinning={loading}>
            <RTable 
              columns={columnsOrders}
              datasources={ordersFormatted}
              rowSelection={rowOrderSelection}
              custom={customCell}
            />
          </Spin>
        </Col>
      </Row>
      
      <Row gutter={[24, 24]}>
        <Col span={3}>
          <Tooltip placement="right" title={esES.PAYMENT.CREATE_NEW_PAYMENT}>
            <Button 
              type="primary" 
              onClick={showDrawer} 
              disabled={state.isDisableNewButton}
            >
              <DollarOutlined />{esES.TABLE.BUTTONS.NEW}
            </Button>
          </Tooltip>
        </Col>
        <Col span={1} offset={20}>
          <Tooltip placement="left" title={esES.PAYMENT.PRINT_ALL}>
            <Button 
              type="primary" 
              ghost 
              onClick={onClickPrintAll} 
              disabled={paymentsFormatted.length === 0}
            >
              <PrinterOutlined />
            </Button>
          </Tooltip>
        </Col>
      </Row>
      
      <Row gutter={[24, 24]}>
        <Col xs={24} sm={24} md={24} lg={24} xl={24}>
          <Drawer 
            title={esES.PAYMENT.NEW_PAYMENT} 
            width={400} 
            destroyOnClose 
            onClose={onCloseDrawer} 
            open={state.isDrawerVisible}
          >
            <PaymentForm 
              disabledOrder
              disabledClient
              loading={loading} 
              defaultData={{
                client: client,
                userCode: USER.code,
                userInitials: `${USER.firstName?.charAt(0) || ''}${USER.lastName?.charAt(0) || ''}`.toUpperCase(),
                idOrder: state.selectedOrder,
                idBranch: USER.idBranch,
                accountClient: '',
              }} 
              save={onSavePayment}
            />
          </Drawer>
          <Spin tip={esES.TABLE.SPINNER} spinning={loading}>
            <RTable 
              columns={columnsPayments}
              datasources={paymentsFormatted}
              custom={customCellPays}
              footer={getFooterPayment}
            />
          </Spin>
        </Col>
      </Row>
    </Card>
  );
};

export default PaymentComposed;