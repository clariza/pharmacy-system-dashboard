import { useState, useEffect, useContext } from 'react';
import { Layout, AutoComplete, Input, Select, Row, Col, Checkbox } from 'antd';
import SaleContext from '../sale-products-context';
import './sale-products-detail-form.css';

const { Content } = Layout;
const { TextArea } = Input;

const MAX_LENGTH_RESULT = 50;
const AUTHORIZATION_CODE = '1234';
const EMPTY_CLIENT = {
  id: undefined,
  name: undefined,
  documentIdentifier: undefined
};

const SaleProductsDetailForm = (props) => {
  const { clients } = useContext(SaleContext);

  const [searchClients, setSearchClients] = useState([]);
  const [selectedClient, setSelectedClient] = useState(EMPTY_CLIENT);
  const [enabledDiscount, setEnableDiscount] = useState(false);
  const [description, setDescription] = useState('');
  const [typePay, setTypePay] = useState('cash');

  useEffect(() => {
    updateSaleData({
      client: selectedClient,
      description,
      typePay 
    });
  }, [selectedClient, description, typePay]);

  const onSearchClient = (searchText, searchByNit) => {
    if ((searchText !== '' || searchText !== undefined) && 
          clients && Array.isArray(clients)) {

      const result = clients.filter(client => {
        if (searchByNit) {
          const clientNit = String(client.documentIdentifier);
          return clientNit.startsWith(String(searchText));
        } else {
          const clientName = String(client.name);
          return clientName.toLowerCase().startsWith(searchText.toLowerCase());
        }
      });

      if (result.length > MAX_LENGTH_RESULT) {
        setSearchClients(result.slice(0, MAX_LENGTH_RESULT));
      } else {
        setSearchClients(result);
      }
    }
  };

  const onSelectClient = (clientIdStr) => {
    if (clientIdStr && clients && Array.isArray(clients)) {
      const client = clients.find(c => String(c.id) === clientIdStr);
      if (client) {
        cleanClientFields();
        setSelectedClient({
          id: String(client.id),
          name: client.name,
          documentIdentifier: String(client.documentIdentifier),
          discountPercentage: client.type ? client.type.discount : 0
        });
      }
    }
  };

  const onChangeClient = (value, element, isChangeNit) => {
    if (value === undefined || value === '' || value === null) {
      cleanClientFields();
    } else {
      value = value.toUpperCase();
      const reg = /^\d+$/;
      if (isChangeNit) {
        const radix = 10;
        const updatedValue = reg.test(value) ? parseInt(value, radix) : selectedClient.documentIdentifier;
        setSelectedClient({...selectedClient, documentIdentifier: updatedValue});
      } else {
        const updatedValue = !reg.test(value) ? value : selectedClient.name;
        setSelectedClient({...selectedClient, name: updatedValue});
      }
    }
  };

  const cleanClientFields = () => {
    setSearchClients([]);
    setSelectedClient(EMPTY_CLIENT);
  };

  const onChangeAuthCode = (evt) => {
    const value = evt.target.value;
    if (value === AUTHORIZATION_CODE && 
      typeof props.onSetEnabledDiscount === 'function') {
      props.onSetEnabledDiscount();
    }
  };

  const updateSaleData = (data) => {
    if (typeof props.updateSaleData === 'function') {
      props.updateSaleData(data);
    }
  };

  return (
    <Layout>
      <Content className="detail-form">
        <Row gutter={[8, 8]}>
          <Col span={12}>
            <AutoComplete
              autoFocus={true}
              allowClear={true}
              onSearch={(text) => onSearchClient(text, true)}
              onChange={(text, el) => onChangeClient(text, el, true)}
              onSelect={onSelectClient}
              value={selectedClient.documentIdentifier}
              options={searchClients.map(client => ({
                value: String(client.id),
                label: `${client.name} <em>${String(client.documentIdentifier)}</em>`
              }))}
              name="clientNit"
              className="search-field"
              size="large"
              placeholder="NIT CLIENTE"
            />
          </Col>
          <Col span={12}>
            <AutoComplete
              allowClear={true}
              onSearch={onSearchClient}
              onChange={(text, el) => onChangeClient(text, el, false)}
              onSelect={onSelectClient}
              value={selectedClient.name}
              options={searchClients.map(client => ({
                value: String(client.id),
                label: `${client.name} <em>${String(client.documentIdentifier)}</em>`
              }))}
              name="clientName"
              className="search-field"
              size="large"
              placeholder="NOMBRE CLIENTE"
            />
          </Col>
        </Row>
        <Row gutter={[8, 8]}>
          <Col span={12}>
            <Select
              className="payment-type"
              defaultValue="cash"
              onChange={(val) => setTypePay(val)}
              placeholder="Tipo de pago"
              size="large"
            >
              <Select.Option value="cash">EFECTIVO</Select.Option>
              <Select.Option value="card">TARJETA</Select.Option>
              <Select.Option value="qr">QR</Select.Option>
              <Select.Option value="credit">CREDITO</Select.Option>
            </Select>
          </Col>
          <Col span={6} style={{marginTop: '10px'}}>
            <Checkbox onChange={(evt) => setEnableDiscount(evt.target.checked)}>
              HABILITAR DESCUENTOS
            </Checkbox>
          </Col>
          {enabledDiscount &&
            <Col span={6}>
              <Input.Password 
                maxLength={4}
                size="large" 
                placeholder="Codigo Autorizacion"
                onChange={onChangeAuthCode} 
              />
            </Col>
          }
        </Row>
        <Row>
          <Col>
            <TextArea 
              rows={3}
              onChange={(evt) => setDescription(evt.target.value)}
              placeholder="OBSERVACIONES"
              value={description}
            />
          </Col>
        </Row>
      </Content>
    </Layout>
  );
};

export default SaleProductsDetailForm;