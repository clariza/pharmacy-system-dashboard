import { useState, useEffect } from 'react';
import { Form, InputNumber, Button, DatePicker, Select } from 'antd';
import { DollarOutlined } from '@ant-design/icons';
import esES from './es_ES.json';
import moment from 'moment';
import './inventory-input-form.css';

const DATE_FORMAT = 'DD/MM/YYYY';
const MAX_LENGTH_RESULT = 50;

function FormInput(props) {
  const [form] = Form.useForm();
  const [searchProducts, setSearchProducts] = useState([]);
  const [isNew, setIsNew] = useState(false);
  const [inputData, setInputData] = useState({
    id: undefined,
    date: undefined,
    barcode: undefined,
    productId: undefined,
    productName: undefined,
    salePrice: undefined,
    quantity: undefined,
    expiration: undefined,
    warehouseId: undefined
  });

  useEffect(() => {
    if (!props.defaultData) {
      setIsNew(true);
    } else {
      const data = props.defaultData;
      const warehouse = props.warehouses.find(w => w.name === data.warehouse);

      setInputData({
        id: data.id,
        barcode: data.barcode,
        expiration: data.expiration,
        productId: data.productId,
        productName: data.productName,
        salePrice: data.salePrice,
        quantity: data.quantity,
        warehouseId: warehouse ? warehouse.id : undefined
      });

      // Establecer valores iniciales en el formulario
      form.setFieldsValue({
        barcode: data.barcode,
        productName: data.productName,
        salePrice: data.salePrice,
        quantity: data.quantity,
        expiration: data.expiration ? moment(new Date(data.expiration)) : null,
        warehouseId: warehouse ? warehouse.id : undefined
      });
    }
  }, [props.defaultData, props.warehouses, form]);

  function formatDate(text) {
    return text ? moment(new Date(text)) : null;
  }

  function handleSubmit(values) {
    const save = props.save;
    
    if (save && typeof save === 'function') {
      if (isNew) {
        save({
          id: inputData.id,
          products: [{
            id: inputData.productId,
            salePrice: inputData.salePrice,
            quantity: inputData.quantity,
            expiration: moment(inputData.expiration).format('YYYY-MM-DD')
          }],
          warehouseId: inputData.warehouseId
        }, isNew);

        handleReset();
      } else {
        save({
          id: inputData.id,
          productId: inputData.productId,
          salePrice: inputData.salePrice,
          quantity: inputData.quantity,
          expiration: moment(inputData.expiration).format('YYYY-MM-DD'),
          warehouseId: inputData.warehouseId
        }, false);
      }
    }
  }

  function handleReset() {
    setInputData({
      id: '',
      date: undefined,
      product: undefined,
      productPrice: undefined,
      productId: undefined,
      amount: undefined,
      description: undefined,
      warehouseId: undefined
    });

    form.resetFields();
  }

  function onSearchProduct(searchText, field) {
    if (Array.isArray(props.products) && searchText) {
      let result = [];
      
      if (field === 'barcode') {
        result = props.products.filter(product =>
          product.barcode && 
          typeof product.barcode === 'string' &&
          product.barcode.toLowerCase().includes(searchText.toLowerCase())
        );
      } else {
        result = props.products.filter(product => 
          product.name && 
          product.name.toLowerCase().includes(searchText.toLowerCase())
        );
      }

      if (result.length > MAX_LENGTH_RESULT) {
        setSearchProducts(result.slice(0, MAX_LENGTH_RESULT));
      } else {
        setSearchProducts(result);
      }
    } else {
      setSearchProducts([]);
    }
  }

  function onSelectProduct(value, option, field) {
    const productId = option.key;
    const product = props.products.find(p => String(p.id) === productId);

    if (product) {
      setInputData({
        ...inputData, 
        productId: product.id,
        productName: product.name,
        barcode: product.barcode
      });

      // Actualizar ambos campos cuando se selecciona un producto
      form.setFieldsValue({
        barcode: product.barcode,
        productName: product.name
      });
    }
  }

  const optWarehouses = props.warehouses && props.warehouses.map(wh => (
    <Select.Option key={wh.id} value={wh.id}>
      {wh.name}
    </Select.Option>
  ));

  // Función para generar opciones de productos para el campo de barcode
  const renderBarcodeOptions = () => {
    return searchProducts.map(product => (
      <Select.Option key={product.id} value={product.barcode}>
        <i>{product.barcode}</i> - {product.name}
      </Select.Option>
    ));
  };

  // Función para generar opciones de productos para el campo de nombre
  const renderProductNameOptions = () => {
    return searchProducts.map(product => (
      <Select.Option key={product.id} value={product.name}>
        <i>{product.barcode}</i> - {product.name}
      </Select.Option>
    ));
  };

  return (
    <Form
      form={form}
      onFinish={handleSubmit}
      layout="vertical"
      initialValues={{
        barcode: inputData.barcode,
        productName: inputData.productName,
        salePrice: inputData.salePrice,
        quantity: inputData.quantity,
        expiration: inputData.expiration ? moment(new Date(inputData.expiration)) : null,
        warehouseId: inputData.warehouseId
      }}
    >
      <Form.Item
        name="barcode"
        label="Código de Barras"
        rules={[{ required: true, message: esES.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <Select
          showSearch
          allowClear
          placeholder="Código de Barras"
          onSearch={(val) => onSearchProduct(val, 'barcode')}
          onSelect={(value, option) => onSelectProduct(value, option, 'barcode')}
          filterOption={false}
        >
          {renderBarcodeOptions()}
        </Select>
      </Form.Item>
      
      <Form.Item
        name="productName"
        label="Nombre Item"
        rules={[{ required: true, message: esES.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <Select
          showSearch
          allowClear
          placeholder="Nombre Item"
          onSearch={(val) => onSearchProduct(val, 'name')}
          onSelect={(value, option) => onSelectProduct(value, option, 'name')}
          filterOption={false}
        >
          {renderProductNameOptions()}
        </Select>
      </Form.Item>
      
      <Form.Item
        name="salePrice"
        label={esES.PRODUCT.PRICE_SALE}
        rules={[{ required: true, message: esES.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <InputNumber 
          className="input-sales-price"
          placeholder={esES.PRODUCT.PRICE_SALE}
          min={0}
          max={1000000}
          prefix={<DollarOutlined />}
          onChange={(val) => setInputData({...inputData, salePrice: val})}
        />
      </Form.Item>
      
      <Form.Item
        name="quantity"
        label={esES.PRODUCT.QUANTITY}
        rules={[{ required: true, message: esES.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <InputNumber 
          className="input-quantity"
          placeholder={esES.PRODUCT.QUANTITY}
          min={0}
          max={100000}
          onChange={(val) => setInputData({...inputData, quantity: val})}
        />
      </Form.Item>
      
      <Form.Item
        name="expiration"
        label={esES.PRODUCT.EXPIRATION}
      >
        <DatePicker 
          format={DATE_FORMAT} 
          className="input-expiration"
          placeholder={esES.PRODUCT.EXPIRATION}
          onChange={(val) => setInputData({...inputData, expiration: val})}
        />
      </Form.Item>
      
      <Form.Item
        name="warehouseId"
        label="Almacen"
        rules={[{ required: true, message: esES.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <Select
          showSearch
          allowClear
          placeholder="Almacen"
          optionFilterProp="children"
          onChange={(val) => setInputData({...inputData, warehouseId: val})}
          filterOption={(input, option) =>
            option.children.toLowerCase().includes(input.toLowerCase())
          }
        >
          {optWarehouses}
        </Select>
      </Form.Item>
      
      <Form.Item>
        <Button type="primary" loading={props.loading} block htmlType="submit">
          {esES.FORM.SAVE}
        </Button>
      </Form.Item>
    </Form>
  );
}

export default FormInput;