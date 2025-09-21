import React, { useState, useEffect, useCallback } from 'react';
import { Form, Input, AutoComplete, Row, Col } from 'antd';
import { 
  SearchOutlined, 
  PhoneOutlined, 
  HomeOutlined 
} from '@ant-design/icons';
import equal from 'fast-deep-equal';
import esES from '../../assets/i18n/es_ES.json';
import './client-search-component.css';

const MAX_LENGTH_FILTER = 50;

const ClientSearch = (props) => {
  const [form] = Form.useForm();
  const [client, setClient] = useState({
    code: '',
    fullname: undefined,
    phone: undefined,
    address: undefined,
    document: undefined
  });
  const [datasource, setDatasource] = useState([]);
  const [clientsFormatted, setClientsFormatted] = useState([]);

  // Formatear clientes
  const formatClients = useCallback(() => {
    if (props.clients && Array.isArray(props.clients) && props.clients.length > 0) {
      const result = props.clients.map(client => ({
        code: client.code, 
        firstname: client.firstname,
        lastname: client.lastname,
        fullname: client.firstname.concat(' ', client.lastname),
        document: client.document !== null ? client.document.toString() : undefined,
        type: client.type,
        email: client.email,
        phone: client.phone,
        address: client.address
      }));
      setClientsFormatted(result);
    }
  }, [props.clients]);

  // Efecto para formatear clientes al montar y cuando cambian los props
  useEffect(() => {
    formatClients();
  }, [formatClients]);

  // Efecto para actualizar el estado cuando cambian los defaultData
  useEffect(() => {
    if (props.defaultData) {
      const document = typeof props.defaultData.document === 'number' ? 
        "".concat(props.defaultData.document) : props.defaultData.document;
      
      const newClient = {
        code: props.defaultData.code,
        fullname: props.defaultData.fullname,
        phone: props.defaultData.phone,
        address: props.defaultData.address,
        document
      };
      
      setClient(newClient);
      form.setFieldsValue(newClient);
    }
  }, [props.defaultData, form]);

  // Manejar cambio de cliente
  const onChangeClient = useCallback((clientData) => {
    if (typeof props.onChangeClient === 'function') {
      props.onChangeClient(clientData);
    }
  }, [props.onChangeClient]);

  // Manejar cambio de entrada
  const handleInputChange = useCallback((selected) => {
    if (typeof selected === 'string') {
      const result = datasource.filter(clientData => clientData.code === selected);
      if (result && result.length > 0) {
        handleReset();
        const client = result[0];
        setClient(client);
        onChangeClient(client);
      }
    } else if (selected && selected.target) {
      const updatedClient = {
        ...client,
        [selected.target.name]: selected.target.value
      };
      setClient(updatedClient);
      onChangeClient(updatedClient);
    }
  }, [datasource, client, onChangeClient]);

  // Resetear formulario
  const handleReset = useCallback(() => {
    const resetClient = {
      code: '',
      fullname: undefined,
      phone: undefined,
      address: undefined,
      document: undefined,
    };
    setClient(resetClient);
    form.resetFields();
    onChangeClient(resetClient);
  }, [form, onChangeClient]);

  // Búsqueda por nombre
  const onSearchByName = useCallback((searchName) => {
    if (searchName) {
      const result = clientsFormatted.filter(client => 
        client.fullname.toLowerCase().includes(searchName.toLowerCase())
      );
      setDatasource(result.length > MAX_LENGTH_FILTER ? 
        result.slice(0, MAX_LENGTH_FILTER) : result);
    }
  }, [clientsFormatted]);

  // Búsqueda por documento
  const onSearchByDocument = useCallback((searchDocument) => {
    if (searchDocument) {
      const result = clientsFormatted.filter(client => 
        client.document && client.document.startsWith(searchDocument)
      );
      setDatasource(result.length > MAX_LENGTH_FILTER ? 
        result.slice(0, MAX_LENGTH_FILTER) : result);
    }
  }, [clientsFormatted]);

  // Opciones para AutoComplete
  const nameOptions = datasource.map(client => ({
    value: client.code,
    label: client.fullname
  }));

  const documentOptions = datasource.map(client => ({
    value: client.code,
    label: `${client.document} - ${client.fullname}`
  }));

  return (
    <Form form={form} layout="inline" initialValues={client}>
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={24} md={6} lg={6} xl={6}>
          <Form.Item name="name">
            <AutoComplete 
              autoFocus={true}
              allowClear={true}
              className="search-field-client-form"
              options={nameOptions}
              onSearch={onSearchByName}
              onSelect={handleInputChange}
              onChange={(value) => {
                if (!value) {
                  handleReset();
                } else {
                  const reg = /^\d+-[a-zA-Z]+-[a-zA-Z]+$/;
                  if (!reg.test(value)) {
                    const updatedClient = { ...client, fullname: value };
                    setClient(updatedClient);
                    onChangeClient(updatedClient);
                  }
                }
              }}
              placeholder={esES.CLIENT_SEARCH_PANEL.NAME}
            >
              <Input prefix={<SearchOutlined />} />
            </AutoComplete>
          </Form.Item>
        </Col>
        <Col xs={24} sm={24} md={6} lg={6} xl={6}>
          <Form.Item name="document">
            <AutoComplete 
              allowClear={true}
              className="search-field-client-form"
              options={documentOptions}
              onSearch={onSearchByDocument}
              onSelect={handleInputChange}
              onChange={(value) => {
                if (!value) {
                  handleReset();
                } else {
                  const reg = /^\d+-[a-zA-Z]+-[a-zA-Z]+$/;
                  if (!reg.test(value)) {
                    const updatedClient = { ...client, document: value };
                    setClient(updatedClient);
                    onChangeClient(updatedClient);
                  }
                }
              }}
              placeholder={esES.CLIENT_SEARCH_PANEL.DOCUMENT}
            >
              <Input prefix={<SearchOutlined />} />
            </AutoComplete>
          </Form.Item>
        </Col>
        <Col xs={24} sm={24} md={6} lg={6} xl={6}>
          <Form.Item name="phone">
            <Input 
              className="optional-field-client-form"
              prefix={<PhoneOutlined />}
              onChange={handleInputChange}
              placeholder={esES.CLIENT_SEARCH_PANEL.PHONE}
            />
          </Form.Item>
        </Col>
        <Col xs={24} sm={24} md={6} lg={6} xl={6}>
          <Form.Item name="address">
            <Input 
              className="optional-field-client-form"
              prefix={<HomeOutlined />}
              onChange={handleInputChange}
              placeholder={esES.CLIENT_SEARCH_PANEL.ADDRESS}
            />
          </Form.Item>
        </Col>
      </Row>
    </Form>
  );
};

export default ClientSearch;