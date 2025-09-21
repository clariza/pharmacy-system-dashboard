import { useState, useEffect, useRef } from 'react';
import { 
  Row, Col, Input, Button, Modal, 
  Tooltip, message, Form, Select, 
  InputNumber, Spin 
} from 'antd';
import { 
  MinusOutlined, 
  CheckOutlined, 
  PrinterOutlined 
} from '@ant-design/icons';
import equal from 'fast-deep-equal';
import esES from './../../assets/i18n/es_ES.json';
import DeliveryPdfTemplate from './../order-component/order-delivery-pdf-template';
import RTable from '../common/r-table';
import './delivery-order-modal.css';
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";

pdfMake.vfs = pdfFonts.pdfMake.vfs;

const TIME_DISPLAY_SUCCESS_MESSAGES = 1;
const TIME_DISPLAY_FAIL_MESSAGES = 5;

const { Option } = Select;

const DeliveryOrderModal = (props) => {
  const [visible, setVisible] = useState(false);
  const [pageSizeOrder, setPageSizeOrder] = useState(5);
  const [pageSizeDelivery, setPageSizeDelivery] = useState(10);
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState(undefined);
  const [form] = Form.useForm();
  const prevPropsRef = useRef();

  const columnsDelivery = [{
    title: esES.DELIVERY.ID,
    column: 'id',
    isKey: true
  }, {
    title: esES.DELIVERY.QUANTITY,
    column: 'quantity',
    sorter: true
  }, {
    title: esES.DELIVERY.UNIT,
    column: 'unit.name',
  }, {
    title: esES.DELIVERY.DETAIL,
    column: 'description',
    nullable: true,
  }, {
    title: esES.TABLE.OPERATION,
    custom: true
  }];

  useEffect(() => {
    setLoading(true);
    props.onFetchUnits();
  }, []);

  useEffect(() => {
    prevPropsRef.current = props;
  });

  useEffect(() => {
    const prevProps = prevPropsRef.current;
    
    if (!equal(props.visible, prevProps?.visible)) {
      setVisible(props.visible);

      if (props.visible && props.deliveryData && props.deliveryData.id) {
        setOrderId(props.deliveryData.id);
        props.onFetchAllDeliveryOrdersByOrder(props.deliveryData.id);
      }
    }

    if (!equal(props.response, prevProps?.response)) {
      displayResponseMessage(props.response);
    }

    if (!equal(props.loading, prevProps?.loading)) {
      setLoading(props.loading);
    }
  }, [props]);

  const displayResponseMessage = (response) => {
    if (!response) return;
    
    const messageConfig = {
      200: () => message.success(response.message, TIME_DISPLAY_SUCCESS_MESSAGES),
      201: () => message.success(response.message, TIME_DISPLAY_SUCCESS_MESSAGES),
      204: () => message.warning(response.message, TIME_DISPLAY_SUCCESS_MESSAGES),
      401: () => message.warning(response.message, TIME_DISPLAY_FAIL_MESSAGES),
      default: () => message.error(response.message, TIME_DISPLAY_FAIL_MESSAGES)
    };

    (messageConfig[response.status] || messageConfig.default)();
  };

  const customCellDelivery = (value) => {
    return (
      <Button.Group>
        <Tooltip placement="right" title={esES.DELIVERY.REMOVE}>
          <Button type="danger" size='small' onClick={() => onClickRemove(value)}>
            <MinusOutlined />
          </Button>
        </Tooltip>
      </Button.Group>
    );
  };

  const onPageOrderSizeChange = (current, newSize) => {
    setPageSizeOrder(newSize);
  };

  const onPageDeliverySizeChange = (current, newSize) => {
    setPageSizeDelivery(newSize);
  };

  const handleReset = () => {
    form.resetFields();
  };

  const onSaveDeliveryOrder = (values) => {
    const save = props.onSaveDeliveryOrder;

    if (save && typeof save === 'function') {
      const { id } = props.deliveryData;
      const newDeliveryItem = {
        unitId: values.unit,
        orderId: id,
        quantity: values.quantity,
        description: values.detail
      };

      save(newDeliveryItem, true);
      handleReset();
    }
  };

  const onClickRemove = (record) => {
    if (record && record.id) {
      const remove = props.onDeleteDeliveryOrder;

      if (remove && typeof remove === 'function') {
        remove(record.id);
      }
    }
  };

  const onClickPrintAll = () => {
    const order = props.deliveryData;
    if (order && Array.isArray(order.deliveries) && props.deliveryOrders) {
      order.deliveries = props.deliveryOrders;
      generatePdfTemplate(order);
    }
  };

  const generatePdfTemplate = (order) => {
    if (order) {
      const template = new DeliveryPdfTemplate(order);
      pdfMake.createPdf(template.docDefinition).open();
    }
  };

  const onCancelModal = () => {
    if (typeof props.handlerDeliveryOrderModal === 'function') {
      props.handlerDeliveryOrderModal(false);
    }
  };

  const isReadyToPrintDeliveries = () => {
    return props.deliveryOrders && 
      Array.isArray(props.deliveryOrders) && 
      props.deliveryOrders.length > 0;
  };

  return (
    <Modal
      title={esES.DELIVERY.TITLE.concat(': ', orderId)}
      cancelText={esES.ORDER.MODAL.BUTTONS.CLOSE}
      open={visible}
      destroyOnClose={true}
      onCancel={onCancelModal}
      footer={[
        <Button key="back" onClick={onCancelModal}>
          {esES.ORDER.MODAL.BUTTONS.CLOSE}
        </Button>,
      ]}
    >
      <Row justify="center" align="middle">
        <Col span={24}>
          <Form 
            form={form} 
            onFinish={onSaveDeliveryOrder} 
            layout="vertical"
          >
            <Row justify="center" align="middle" gutter={[8, 8]}>
              <Col span={4}>
                <Form.Item
                  name="quantity"
                  rules={[{required: true, message: esES.DELIVERY.MESSAGE_EMPTY_FIELD}]}
                >
                  <InputNumber 
                    style={{ width: '100%' }} 
                    placeholder={esES.DELIVERY.QUANTITY}
                    autoFocus
                  />
                </Form.Item>
              </Col>
              <Col span={4}>
                <Form.Item
                  name="unit"
                  rules={[{required: true, message: esES.DELIVERY.MESSAGE_EMPTY_FIELD}]}
                >
                  <Select
                    showSearch
                    allowClear={true}
                    placeholder={esES.DELIVERY.UNIT}
                    optionFilterProp="children"
                    filterOption={(input, option) =>
                      option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0}
                  >
                    {props.units &&
                      props.units.map(unit =>
                        <Option key={unit.id} value={unit.id}>
                          {unit.name}
                        </Option>)
                    }
                  </Select>
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item name="detail">
                  <Input placeholder={esES.DELIVERY.DETAIL} allowClear/>
                </Form.Item>
              </Col>
              <Col span={4}>
                <Form.Item>
                  <Button loading={loading} type="primary" block htmlType="submit">
                    <CheckOutlined />
                    {esES.DELIVERY.ADD}
                  </Button>
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </Col>
      </Row>
      <Row justify="center" gutter={[8, 8]}>
        <Col span={24}>
          <Spin tip={esES.TABLE.SPINNER} spinning={loading}>
            <RTable 
              pageSize={pageSizeDelivery}
              columns={columnsDelivery}
              datasources={props.deliveryOrders}
              custom={customCellDelivery}
            />
          </Spin>
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col>
          <Tooltip placement="right" title={esES.DELIVERY.PRINT}>
            <Button 
              type="primary" 
              ghost 
              onClick={onClickPrintAll} 
              disabled={!isReadyToPrintDeliveries()}
            >
              <PrinterOutlined />
              {esES.DELIVERY.PRINT}
            </Button>
          </Tooltip>
        </Col>
      </Row>
    </Modal>
  );
};

export default DeliveryOrderModal;