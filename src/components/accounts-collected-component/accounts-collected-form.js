import React, { useState, useEffect, useMemo } from 'react';
import { Form, Input, Button, Select, InputNumber, AutoComplete } from 'antd';
import FormItem from 'antd/lib/form/FormItem';
import equal from 'fast-deep-equal';
import esES from '../../assets/i18n/es_ES.json';
import { toPascalCase } from '../common/r-util';

const { Option, OptGroup } = Select;
const { TextArea } = Input;
const statusArray = ['Cancelada', 'Pendiente'];
const MAX_LENGTH_FILTER = 50;

const FormAccountCollected = (props) => {
  const isNew = !(props.defaultData !== undefined);
  
  const [form] = Form.useForm();
  
  const [id, setId] = useState('');
  const [idOrder, setIdOrder] = useState(undefined);
  const [client, setClient] = useState({
    id: '',
    firstname: undefined,
    lastname: undefined,
    fullname: undefined,
    document: undefined,
  });
  const [amount, setAmount] = useState(undefined);
  const [status, setStatus] = useState(isNew ? 'Pendiente' : 'Cancelada');
  const [description, setDescription] = useState(undefined);
  const [datasourceClients, setDatasourceClients] = useState([]);
  const [ordersFormatted, setOrdersFormatted] = useState([]);
  const [clientsFormatted, setClientsFormatted] = useState([]);

  // Inicializar estado con los datos por defecto
  useEffect(() => {
    if (props.defaultData) {
      const data = props.defaultData;
      const fullname = `${data.client.firstname} ${data.client.lastname}`;
      
      setId(data.id || '');
      setIdOrder(data.idOrder || undefined);
      setClient({
        ...data.client,
        fullname
      });
      setAmount(data.amount || undefined);
      setStatus(data.status || 'Cancelada');
      setDescription(data.description || undefined);
      
      // Establecer valores iniciales en el formulario
      form.setFieldsValue({
        clientName: fullname,
        idOrder: data.idOrder,
        status: data.status,
        amount: data.amount,
        description: data.description
      });
    }
  }, [props.defaultData, form]);

  // Formatear clientes cuando cambien las props
  useEffect(() => {
    const formatClients = () => {
      if (props.clients && Array.isArray(props.clients) && props.clients.length > 0) {
        const result = props.clients.map(client => {
          return {
            id: client.code, 
            firstname: client.firstname,
            lastname: client.lastname,
            fullname: `${client.firstname} ${client.lastname}`,
            document: client.document !== null ? client.document.toString() : undefined
          };
        });

        setClientsFormatted(result);
      }
    };

    formatClients();
  }, [props.clients]);

  // Formatear órdenes cuando cambien las props
  useEffect(() => {
    const formatOrders = () => {
      const result = [];
      if (props.ordersClient && Array.isArray(props.ordersClient) && props.ordersClient.length > 0) {
        props.ordersClient.forEach(order => result.push(order));
      }

      setOrdersFormatted(result);
    };

    formatOrders();
  }, [props.ordersClient]);

  const onSearchByName = (searchName) => {
    if (searchName !== '' && searchName !== undefined) {
      const result = clientsFormatted.filter(client => 
        client.fullname.toLowerCase().indexOf(searchName.toLowerCase()) !== -1);
      
      if (result.length > MAX_LENGTH_FILTER) {
        setDatasourceClients(result.slice(0, MAX_LENGTH_FILTER));
      } else {
        setDatasourceClients(result);
      }
    }
  };

  const onChangeFullname = (value) => {
    if (!value) {
      resetClient();
    } else {
      const reg = /^\d+-[a-zA-Z]+-[a-zA-Z]+$/;
      if (!reg.test(value)) {
        setClient(prevClient => ({
          ...prevClient,
          fullname: value
        }));
      }
    }
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const save = props.save;
      
      if (save && typeof save === 'function') {
        if (isNew) {
          save({ idOrder, amount, description, client, status }, true);
          handleReset();
        } else {
          save({ id, idOrder, amount, description, client, status }, false);
        }
      }
    } catch (err) {
      console.error('Validation failed:', err);
    }
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    if (name === 'description') {
      setDescription(value);
    }
  };

  const handleClientChange = (selected) => {
    const result = datasourceClients.filter(data => data.id === selected);
    if (result && Array.isArray(result) && result.length > 0) {
      resetClient();
      const selectedClient = result[0];
      setClient(selectedClient);
      
      // Actualizar el campo del formulario
      form.setFieldsValue({
        clientName: selectedClient.fullname
      });
    }

    if (selected && props.onFetchOrdersByClient) {
      props.onFetchOrdersByClient(selected);
    }
  };

  const handleOrderChange = (value) => {
    setIdOrder(value);
  };

  const handleAmountChange = (value) => {
    setAmount(value);
  };

  const handleStatusChange = (value) => {
    setStatus(value);
  };

  const handleReset = () => {
    setId('');
    setIdOrder(undefined);
    setClient({
      id: '',
      firstname: undefined,
      lastname: undefined,
      fullname: undefined,
      document: undefined,
    });
    setAmount(undefined);
    setStatus(isNew ? 'Pendiente' : 'Cancelada');
    setDescription(undefined);
    
    form.resetFields();
  };

  const resetClient = () => {
    setClient({
      id: '',
      firstname: undefined,
      lastname: undefined,
      fullname: undefined,
      document: undefined,
    });
    setOrdersFormatted([]);
    setIdOrder(undefined);
    
    form.resetFields();
  };

  // Memoizar opciones para mejorar el rendimiento
  const optionsName = useMemo(() => 
    datasourceClients.map(client => (
      <Option key={client.id}>{client.fullname}</Option>
    )), 
    [datasourceClients]
  );

  const orderGroup = useMemo(() => (
    ordersFormatted && (
      <OptGroup label={esES.CLIENT_ACCOUNT.ORDER}>
        {ordersFormatted.map(order =>
          <Option key={order.id} value={order.id}>
            {order.id}
          </Option>
        )}
      </OptGroup>
    )
  ), [ordersFormatted]);

  const statusGroup = useMemo(() => (
    statusArray && (
      <OptGroup label={esES.CLIENT_ACCOUNT.STATUS}>
        {statusArray.map(status =>
          <Option key={status} value={status}>
            {toPascalCase(status)}
          </Option>
        )}
      </OptGroup>
    )
  ), []);

  return (
    <Form form={form} layout="vertical" onFinish={handleSubmit}>
      <FormItem
        name="clientName"
        label={esES.CLIENT_ACCOUNT.CLIENT}
        rules={[{required: true, message: esES.FORM.MESSAGE_EMPTY_FIELD}]}
      >
        <AutoComplete 
          autoFocus={true}
          disabled={!isNew}
          allowClear={true}
          onSearch={onSearchByName}
          onSelect={handleClientChange}
          onChange={onChangeFullname}
          options={optionsName}
          placeholder={esES.CLIENT_ACCOUNT.CLIENT}
        />
      </FormItem>
      
      <FormItem
        name="idOrder"
        label={esES.CLIENT_ACCOUNT.ORDER}
        rules={[{required: true, message: esES.FORM.MESSAGE_EMPTY_FIELD}]}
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
      </FormItem>
      
      <FormItem
        name="status"
        label={esES.CLIENT_ACCOUNT.STATUS}
        rules={[{required: true, message: esES.FORM.MESSAGE_EMPTY_FIELD}]}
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
      </FormItem>
      
      <FormItem
        name="amount"
        label={esES.CLIENT_ACCOUNT.AMOUNT}
        rules={[{required: true, message: esES.FORM.MESSAGE_EMPTY_FIELD}]}
      >
        <InputNumber 
          style={{ width: '100%' }} 
          onChange={handleAmountChange} 
          placeholder={esES.CLIENT_ACCOUNT.AMOUNT}
        />
      </FormItem>
      
      <FormItem
        name="description"
        label={esES.CLIENT_ACCOUNT.DESCRIPTION}
      >
        <TextArea 
          rows={2} 
          onChange={handleInputChange} 
          placeholder={esES.CLIENT_ACCOUNT.DESCRIPTION} 
        />
      </FormItem>
      
      <FormItem>
        <Button type="primary" block htmlType="submit">
          {esES.FORM.SAVE}
        </Button>
      </FormItem>
    </Form>
  );
};

export default FormAccountCollected;