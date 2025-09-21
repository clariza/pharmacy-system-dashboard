import React, { useState, useEffect, useCallback } from 'react';
import { Form, Input, Button, Select, InputNumber, AutoComplete } from 'antd';
import equal from 'fast-deep-equal';
import esES from '../../assets/i18n/es_ES.json';
import { toPascalCase } from '../common/r-util';

const { Option, OptGroup } = Select;
const { TextArea } = Input;
const statusArray = ['Cancelada', 'Pendiente'];
const MAX_LENGTH_FILTER = 50;

const FormAccountReceivable = ({ 
  defaultData, 
  clients, 
  ordersClient, 
  save, 
  onFetchOrdersByClient 
}) => {
  const [form] = Form.useForm();
  const isNew = !defaultData;

  // Función para generar estado inicial
  const generateInitialState = useCallback(() => {
    if (defaultData) {
      const data = { ...defaultData };
      data.client.fullname = `${data.client.firstname} ${data.client.lastname}`;
      return {
        ...data,
        datasourceClients: [],
        ordersFormatted: [],
        clientsFormatted: []
      };
    } else {
      return {
        id: '',
        idOrder: undefined,
        client: {
          id: '',
          firstname: undefined,
          lastname: undefined,
          fullname: undefined,
          document: undefined,
        },
        amount: undefined,
        status: isNew ? 'Pendiente' : 'Cancelada',
        clientsFormatted: [],
        datasourceClients: [],
        ordersFormatted: [],
        description: undefined
      };
    }
  }, [defaultData, isNew]);

  const [state, setState] = useState(generateInitialState);

  // Formatear clientes
  const formatClients = useCallback(() => {
    if (clients && Array.isArray(clients) && clients.length > 0) {
      const result = clients.map(client => ({
        id: client.code,
        firstname: client.firstname,
        lastname: client.lastname,
        fullname: `${client.firstname} ${client.lastname}`,
        document: client.document !== null ? client.document.toString() : undefined
      }));
      setState(prevState => ({ ...prevState, clientsFormatted: result }));
    }
  }, [clients]);

  // Formatear órdenes
  const formatOrders = useCallback(() => {
    const result = [];
    if (ordersClient && Array.isArray(ordersClient) && ordersClient.length > 0) {
      ordersClient.forEach(order => result.push(order));
    }
    setState(prevState => ({ ...prevState, ordersFormatted: result }));
  }, [ordersClient]);

  // Efectos
  useEffect(() => {
    formatClients();
  }, [formatClients]);

  useEffect(() => {
    formatOrders();
  }, [formatOrders]);

  // Búsqueda por nombre
  const onSearchByName = useCallback((searchName) => {
    if (searchName !== '' && searchName !== undefined) {
      const result = state.clientsFormatted.filter(client => 
        client.fullname.toLowerCase().indexOf(searchName.toLowerCase()) !== -1
      );
      const datasourceClients = result.length > MAX_LENGTH_FILTER 
        ? result.slice(0, MAX_LENGTH_FILTER) 
        : result;
      setState(prevState => ({ ...prevState, datasourceClients }));
    }
  }, [state.clientsFormatted]);

  // Cambio en fullname
  const onChangeFullname = useCallback((value) => {
    if (!value) {
      resetClient();
    } else {
      const reg = /^\d+-[a-zA-Z]+-[a-zA-Z]+$/;
      if (!reg.test(value)) {
        setState(prevState => ({
          ...prevState,
          client: { ...prevState.client, fullname: value }
        }));
      }
    }
  }, []);

  // Submit del formulario
  const handleSubmit = useCallback(async (values) => {
    if (save && typeof save === 'function') {
      const { id, idOrder, amount, description, client, status } = state;
      if (isNew) {
        save({ idOrder, amount, description, client, status }, true);
        handleReset();
      } else {
        save({ id, idOrder, amount, description, client, status }, false);
      }
    }
  }, [save, state, isNew]);

  // Cambio en input general
  const handleInputChange = useCallback((event) => {
    setState(prevState => ({
      ...prevState,
      [event.target.name]: event.target.value
    }));
  }, []);

  // Cambio de cliente
  const handleClientChange = useCallback((selected) => {
    const result = state.datasourceClients.filter(data => data.id === selected);
    if (result && Array.isArray(result) && result.length > 0) {
      resetClient();
      const client = result[0];
      setState(prevState => ({ ...prevState, client }));
    } else {
      if (selected && selected.target) {
        setState(prevState => ({
          ...prevState,
          client: {
            ...prevState.client,
            [selected.target.name]: selected.target.value
          }
        }));
      }
    }
    if (selected && onFetchOrdersByClient) {
      onFetchOrdersByClient(selected);
    }
  }, [state.datasourceClients, onFetchOrdersByClient]);

  // Cambio de orden
  const handleOrderChange = useCallback((idOrder) => {
    setState(prevState => ({ ...prevState, idOrder }));
  }, []);

  // Cambio de monto
  const handleAmountChange = useCallback((amount) => {
    setState(prevState => ({ ...prevState, amount }));
  }, []);

  // Cambio de estado
  const handleStatusChange = useCallback((status) => {
    setState(prevState => ({ ...prevState, status }));
  }, []);

  // Reset del formulario
  const handleReset = useCallback(() => {
    const resetState = {
      id: '',
      idOrder: undefined,
      client: {
        id: '',
        firstname: undefined,
        lastname: undefined,
        fullname: undefined,
        document: undefined,
      },
      amount: undefined,
      status: isNew ? 'Pendiente' : 'Cancelada',
      description: undefined
    };
    setState(prevState => ({ ...prevState, ...resetState }));
    form.resetFields();
  }, [form, isNew]);

  // Reset de cliente
  const resetClient = useCallback(() => {
    const clientReset = {
      client: {
        id: '',
        firstname: undefined,
        lastname: undefined,
        fullname: undefined,
        document: undefined,
      },
      ordersFormatted: [],
      idOrder: undefined
    };
    setState(prevState => ({ ...prevState, ...clientReset }));
    form.resetFields();
  }, [form]);

  // Opciones para AutoComplete
  const optionsName = state.datasourceClients.map(client => 
    <Option key={client.id}>{client.fullname}</Option>
  );

  // Grupo de órdenes
  const orderGroup = state.ordersFormatted && (
    <OptGroup label={esES.CLIENT_ACCOUNT.ORDER}>
      {state.ordersFormatted.map(order =>
        <Option key={order.id} value={order.id}>
          {order.id}
        </Option>
      )}
    </OptGroup>
  );

  // Grupo de estados
  const statusGroup = statusArray && (
    <OptGroup label={esES.CLIENT_ACCOUNT.STATUS}>
      {statusArray.map(status =>
        <Option key={status} value={status}>
          {toPascalCase(status)}
        </Option>
      )}
    </OptGroup>
  );

  return (
    <Form 
      form={form}
      onFinish={handleSubmit} 
      layout="vertical"
      initialValues={{
        clientName: state.client.fullname,
        idOrder: state.idOrder,
        status: state.status,
        amount: state.amount,
        description: state.description
      }}
    >
      <Form.Item
        name="clientName"
        rules={[{ required: true, message: esES.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <AutoComplete 
          autoFocus={true}
          disabled={!isNew}
          allowClear={true}
          onSearch={onSearchByName}
          onSelect={handleClientChange}
          onChange={onChangeFullname}
          options={optionsName.map(option => ({
            value: option.key,
            label: option.props.children
          }))}
          placeholder={esES.CLIENT_ACCOUNT.CLIENT}
        />
      </Form.Item>

      <Form.Item
        name="idOrder"
        rules={[{ required: true, message: esES.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <Select 
          showSearch
          disabled={!isNew}
          allowClear={true}
          onChange={handleOrderChange}
          placeholder={esES.CLIENT_ACCOUNT.ORDER}
        >
          {orderGroup}
        </Select>
      </Form.Item>

      <Form.Item
        name="status"
        rules={[{ required: true, message: esES.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <Select 
          showSearch
          disabled={isNew}
          allowClear={true}
          onChange={handleStatusChange}
          placeholder={esES.CLIENT_ACCOUNT.STATUS}
        >
          {statusGroup}
        </Select>
      </Form.Item>

      <Form.Item
        name="amount"
        rules={[{ required: true, message: esES.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <InputNumber 
          style={{ width: '100%' }} 
          onChange={handleAmountChange} 
          placeholder={esES.CLIENT_ACCOUNT.AMOUNT}
        />
      </Form.Item>

      <Form.Item name="description">
        <TextArea 
          rows={2} 
          onChange={handleInputChange} 
          name="description" 
          placeholder={esES.CLIENT_ACCOUNT.DESCRIPTION} 
        />
      </Form.Item>

      <Form.Item>
        <Button type="primary" block htmlType="submit">
          {esES.FORM.SAVE}
        </Button>
      </Form.Item>
    </Form>
  );
};

export default FormAccountReceivable;