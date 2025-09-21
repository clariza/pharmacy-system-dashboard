import React, { useState, useCallback, useMemo } from 'react';
import { Form, Input, Button, Select, InputNumber } from 'antd';
import esES from '../../assets/i18n/es_ES.json';
import { toPascalCase } from '../common/r-util';

const { Option, OptGroup } = Select;
const { TextArea } = Input;

const FormPay = ({
  defaultData,
  loading = false,
  clients = [],
  orders = [],
  disabledClient = false,
  disabledOrder = false,
  save
}) => {
  const [form] = Form.useForm();
  const isNew = useMemo(() => !defaultData, [defaultData]);

  // Estado inicial
  const initialState = useMemo(() => {
    if (defaultData) {
      return defaultData;
    }
    return {
      id: '',
      client: undefined,
      userCode: undefined,
      order: undefined,
      branch: undefined,
      accountClient: undefined,
      amount: undefined,
      type: undefined,
      observation: undefined
    };
  }, [defaultData]);

  const [state, setState] = useState(initialState);

  // Handlers
  const handleSubmit = useCallback((values) => {
    if (save && typeof save === 'function') {
      save(state, true);
      handleReset();
    }
  }, [state, save]);

  const handleInputChange = useCallback((event) => {
    const { name, value } = event.target;
    setState(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleReset = useCallback(() => {
    const resetState = {
      id: '',
      client: undefined,
      userCode: undefined,
      order: undefined,
      branch: undefined,
      accountClient: undefined,
      amount: undefined,
      type: undefined,
      observation: undefined
    };
    
    setState(resetState);
    form.resetFields();
  }, [form]);

  const onChangeClient = useCallback((value) => {
    try {
      const client = JSON.parse(value);
      setState(prev => ({ ...prev, client }));
    } catch {
      setState(prev => ({ ...prev, client: value }));
    }
  }, []);

  const onChangeOrder = useCallback((value) => {
    try {
      const order = JSON.parse(value);
      setState(prev => ({ ...prev, order }));
    } catch {
      setState(prev => ({ ...prev, order: value }));
    }
  }, []);

  const onChangeType = useCallback((value) => {
    setState(prev => ({ ...prev, type: value }));
  }, []);

  const onChangeAmount = useCallback((value) => {
    setState(prev => ({ ...prev, amount: value }));
  }, []);

  // Opciones memoizadas para mejor rendimiento
  const clientOptions = useMemo(() => {
    if (!clients || !Array.isArray(clients)) return [];
    
    return clients.map(client => ({
      value: JSON.stringify(client),
      label: toPascalCase(`${client.firstname} ${client.lastname}`)
    }));
  }, [clients]);

  const orderOptions = useMemo(() => {
    if (!orders || !Array.isArray(orders)) return [];
    
    return orders.map(order => ({
      value: JSON.stringify(order),
      label: order.id
    }));
  }, [orders]);

  const paymentTypeOptions = useMemo(() => [
    { value: "Efectivo", label: "Efectivo" },
    { value: "Cheque", label: "Cheque" },
    { value: "Deposito", label: "Deposito" }
  ], []);

  // Valores iniciales del formulario
  const formInitialValues = useMemo(() => ({
    client: defaultData ? (state.client?.id || state.client) : state.client,
    idOrder: state.idOrder,
    order: state.order,
    amount: state.amount,
    type: state.type,
    observation: state.observation
  }), [defaultData, state]);

  return (
    <Form 
      form={form}
      onFinish={handleSubmit} 
      layout="vertical"
      initialValues={formInitialValues}
    >
      {/* Campo Cliente - Modo Select */}
      {clients && !defaultData && (
        <Form.Item
          name="client"
          rules={[{ required: true, message: esES.PAYMENT.MESSAGE_EMPTY_FIELD }]}
        >
          <Select
            showSearch
            disabled={disabledClient}
            allowClear
            placeholder={esES.PAYMENT.CLIENT}
            optionFilterProp="label"
            onChange={onChangeClient}
            options={[{
              label: esES.PAYMENT.CLIENTS,
              options: clientOptions
            }]}
          />
        </Form.Item>
      )}

      {/* Campo Cliente - Modo Input (cuando hay defaultData) */}
      {defaultData && (
        <Form.Item
          name="client"
          rules={[{ required: true, message: esES.PAYMENT.MESSAGE_EMPTY_FIELD }]}
        >
          <Input 
            placeholder={esES.PAYMENT.CLIENT} 
            disabled={disabledClient}
            value={state.client?.id || state.client}
          />
        </Form.Item>
      )}

      {/* Campo Orden - Modo Select */}
      {orders && !defaultData && (
        <Form.Item
          name="order"
          rules={[{ required: true, message: esES.PAYMENT.MESSAGE_EMPTY_FIELD }]}
        >
          <Select
            showSearch
            disabled={disabledOrder}
            allowClear
            placeholder={esES.PAYMENT.ORDER}
            optionFilterProp="label"
            onChange={onChangeOrder}
            options={[{
              label: esES.PAYMENT.ORDERS,
              options: orderOptions
            }]}
          />
        </Form.Item>
      )}

      {/* Campo Orden - Modo Input (cuando hay defaultData) */}
      {defaultData && (
        <Form.Item
          name="idOrder"
          rules={[{ required: true, message: esES.PAYMENT.MESSAGE_EMPTY_FIELD }]}
        >
          <Input 
            placeholder={esES.PAYMENT.ORDER} 
            disabled={disabledOrder}
            value={state.idOrder}
          />
        </Form.Item>
      )}

      {/* Campo Monto */}
      <Form.Item
        name="amount"
        rules={[{ required: true, message: esES.PAYMENT.MESSAGE_EMPTY_FIELD }]}
      >
        <InputNumber 
          style={{ width: '100%' }} 
          onChange={onChangeAmount} 
          placeholder={esES.PAYMENT.AMOUNT}
        />
      </Form.Item>

      {/* Campo Tipo de Pago */}
      <Form.Item
        name="type"
        rules={[{ required: true, message: esES.PAYMENT.MESSAGE_EMPTY_FIELD }]}
      >
        <Select
          showSearch
          allowClear
          placeholder={esES.PAYMENT.TYPE}
          optionFilterProp="label"
          onChange={onChangeType}
          options={paymentTypeOptions}
        />
      </Form.Item>

      {/* Campo Observación */}
      <Form.Item name="observation">
        <TextArea 
          rows={2} 
          onChange={handleInputChange} 
          placeholder={esES.PAYMENT.OBSERVATION} 
          name="observation" 
        />
      </Form.Item>

      {/* Botón Submit */}
      <Form.Item>
        <Button 
          loading={loading} 
          type="primary" 
          block 
          htmlType="submit"
        >
          {esES.PAYMENT.SAVE}
        </Button>
      </Form.Item>
    </Form>
  );
};

export default FormPay;