import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Form, Input, Button, Select, InputNumber, AutoComplete } from 'antd';
import esES from '../../assets/i18n/es_ES.json';
import equal from 'fast-deep-equal';

const { Option, OptGroup } = Select;
const { TextArea } = Input;
const MAX_LENGTH_FILTER = 50;

// Función para obtener usuario desde localStorage de forma segura
const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem('user') || '{}');
  } catch {
    return {};
  }
};

const FormPay = ({ 
  defaultData,
  loading = false,
  clients = [],
  ordersClient = [],
  save,
  onFetchOrdersByClient
}) => {
  const [form] = Form.useForm();
  const USER = useMemo(() => getUser(), []);
  const isNew = useMemo(() => !defaultData, [defaultData]);

  // Estado inicial
  const initialState = useMemo(() => {
    if (defaultData) {
      return defaultData;
    }
    return {
      id: '',
      client: {
        id: '',
        firstname: undefined,
        lastname: undefined,
        fullname: undefined,
        document: undefined,
      },
      idOrder: undefined,
      userCode: undefined,
      branch: undefined,
      accountClient: undefined,
      amount: undefined,
      type: undefined,
      observation: undefined,
    };
  }, [defaultData]);

  // Estados
  const [state, setState] = useState(initialState);
  const [clientsFormatted, setClientsFormatted] = useState([]);
  const [datasourceClients, setDatasourceClients] = useState([]);
  const [ordersFormatted, setOrdersFormatted] = useState([]);

  // Formateo de clientes
  const formatClients = useCallback(() => {
    if (!clients || !Array.isArray(clients) || clients.length === 0) return;
    
    const result = clients.map(client => ({
      id: client.code,
      firstname: client.firstname,
      lastname: client.lastname,
      fullname: `${client.firstname} ${client.lastname}`,
      document: client.document?.toString() || undefined
    }));

    setClientsFormatted(result);
  }, [clients]);

  // Formateo de órdenes
  const formatOrders = useCallback(() => {
    if (!ordersClient || !Array.isArray(ordersClient)) {
      setOrdersFormatted([]);
      return;
    }
    setOrdersFormatted([...ordersClient]);
  }, [ordersClient]);

  // Efectos
  useEffect(() => {
    formatClients();
  }, [formatClients]);

  useEffect(() => {
    formatOrders();
  }, [formatOrders]);

  // Handlers
  const onSearchByName = useCallback((searchName) => {
    if (!searchName) return;
    
    const result = clientsFormatted.filter(client => 
      client.fullname.toLowerCase().indexOf(searchName.toLowerCase()) !== -1
    );
    
    const limitedResult = result.length > MAX_LENGTH_FILTER 
      ? result.slice(0, MAX_LENGTH_FILTER) 
      : result;
    
    setDatasourceClients(limitedResult);
  }, [clientsFormatted]);

  const onChangeFullname = useCallback((value) => {
    if (!value) {
      resetClient();
    } else {
      const reg = /^\d+-[a-zA-Z]+-[a-zA-Z]+$/;
      if (!reg.test(value)) {
        setState(prev => ({
          ...prev,
          client: { ...prev.client, fullname: value }
        }));
      }
    }
  }, []);

  const handleOrderChange = useCallback((idOrder) => {
    setState(prev => ({ ...prev, idOrder }));
  }, []);

  const handleClientChange = useCallback((selected) => {
    const result = datasourceClients.filter(data => data.id === selected);
    
    if (result && Array.isArray(result) && result.length > 0) {
      resetClient();
      const client = result[0];
      setState(prev => ({ ...prev, client }));
    } else if (selected && selected.target) {
      setState(prev => ({
        ...prev,
        client: { ...prev.client, [selected.target.name]: selected.target.value }
      }));
    }

    if (selected && onFetchOrdersByClient) {
      onFetchOrdersByClient(selected);
    }
  }, [datasourceClients, onFetchOrdersByClient]);

  const handleSubmit = useCallback((values) => {
    if (!save || typeof save !== 'function') return;
    
    const { idOrder, amount, observation, type, client } = state;
    
    if (isNew) {
      save({
        client,
        userCode: USER.code,
        userInitials: `${USER.firstName?.charAt(0) || ''}${USER.lastName?.charAt(0) || ''}`.toUpperCase(),
        idOrder,
        amount,
        type,
        observation,
        idBranch: USER.idBranch
      }, true);
      handleReset();
    } else {
      save({}, false);
    }
  }, [state, save, isNew, USER]);

  const handleInputChange = useCallback((event) => {
    const { name, value } = event.target;
    setState(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleReset = useCallback(() => {
    const resetState = {
      id: '',
      client: {
        id: '',
        firstname: undefined, 
        lastname: undefined,
        fullname: undefined,
        document: undefined,
      },
      userCode: undefined,
      idOrder: undefined,
      idBranch: undefined,
      accountClient: undefined,
      amount: undefined,
      type: undefined,
      observation: undefined
    };
    
    setState(resetState);
    form.resetFields();
  }, [form]);

  const resetClient = useCallback(() => {
    setState(prev => ({
      ...prev,
      client: {
        id: '',
        firstname: undefined,
        lastname: undefined,
        fullname: undefined,
        document: undefined,
      },
      idOrder: undefined
    }));
    
    setOrdersFormatted([]);
    form.resetFields();
  }, [form]);

  const onChangeType = useCallback((type) => {
    setState(prev => ({ ...prev, type }));
  }, []);

  const onChangeAmount = useCallback((amount) => {
    setState(prev => ({ ...prev, amount }));
  }, []);

  // Opciones memoizadas
  const optionsName = useMemo(() => 
    datasourceClients.map(client => ({ 
      value: client.id, 
      label: client.fullname 
    })), [datasourceClients]
  );

  const orderOptions = useMemo(() => 
    ordersFormatted.map(order => ({
      value: order.id,
      label: order.id
    })), [ordersFormatted]
  );

  const paymentTypeOptions = useMemo(() => [
    { value: "Efectivo", label: "Efectivo" },
    { value: "Cheque", label: "Cheque" },
    { value: "Deposito", label: "Deposito" }
  ], []);

  return (
    <Form 
      form={form}
      onFinish={handleSubmit} 
      layout="vertical"
      initialValues={{
        clientName: state.client.fullname,
        idOrder: state.idOrder,
        amount: state.amount,
        type: state.type,
        observation: state.observation
      }}
    >
      <Form.Item
        name="clientName"
        rules={[{ required: true, message: esES.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <AutoComplete 
          autoFocus={isNew}
          disabled={!isNew}
          allowClear
          onSearch={onSearchByName}
          onSelect={handleClientChange}
          onChange={onChangeFullname}
          options={optionsName}
          placeholder={esES.PAYMENT.CLIENT}
        />
      </Form.Item>

      <Form.Item
        name="idOrder"
        rules={[{ required: true, message: esES.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <Select 
          showSearch
          disabled={!isNew}
          allowClear
          onChange={handleOrderChange}
          placeholder={esES.PAYMENT.ORDER}
          options={[{
            label: esES.PAYMENT.ORDER,
            options: orderOptions
          }]}
        />
      </Form.Item>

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

      <Form.Item name="observation">
        <TextArea 
          rows={2} 
          onChange={handleInputChange} 
          placeholder={esES.PAYMENT.OBSERVATION} 
          name="observation" 
        />
      </Form.Item>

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