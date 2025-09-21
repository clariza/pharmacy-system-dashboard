import React, { useState, useEffect } from 'react';
import { Form, Input, Button, Select, Upload, InputNumber } from 'antd';
import { InboxOutlined, BankOutlined } from '@ant-design/icons';
import esES from '../../assets/i18n/es_ES.json';
import { toPascalCase } from '../common/r-util';

const { Option, OptGroup } = Select;
const { TextArea } = Input;

const FormInvoiceConfig = (props) => {
  const [form] = Form.useForm();
  const [formData, setFormData] = useState({
    id: '',
    name: undefined,
    price: undefined,
    size: undefined,
    model: undefined,
    imagePath: undefined,
    description: undefined
  });

  const isNew = !(props.defaultData !== undefined);

  useEffect(() => {
    if (props.defaultData) {
      setFormData(props.defaultData);
      form.setFieldsValue({
        name: props.defaultData.name,
        price: props.defaultData.price,
        size: props.defaultData.size ? props.defaultData.size.id : undefined,
        model: props.defaultData.model ? props.defaultData.model.name : undefined,
        description: props.defaultData.description
      });
    }
  }, [props.defaultData, form]);

  const handleSubmit = async (values) => {
    try {
      await form.validateFields();
      if (props.save && typeof props.save === 'function') {
        if (isNew) {
          props.save(formData, true);
          handleReset();
        } else {
          props.save(formData, false);
        }
      }
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  const handleInputChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSizeChange = (value) => {
    if (typeof value === 'string') {
      const size = JSON.parse(value);
      setFormData(prev => ({ ...prev, size }));
      form.setFieldValue('size', size.id);
    }
  };

  const handleModelChange = (value) => {
    if (typeof value === 'string') {
      const model = JSON.parse(value);
      setFormData(prev => ({ ...prev, model }));
      form.setFieldValue('model', model.name);
    }
  };

  const handlePriceChange = (value) => {
    setFormData(prev => ({ ...prev, price: value }));
  };

  const handleReset = () => {
    setFormData({
      id: '',
      name: undefined,
      price: undefined,
      size: undefined,
      model: undefined,
      imagePath: undefined,
      description: undefined
    });
    form.resetFields();
  };

  const normFile = (e) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e?.fileList;
  };

  const modelGroup = props.models && (
    <OptGroup label={esES.JAMB.MODEL}>
      {props.models.map(model =>
        <Option key={model.id} value={JSON.stringify(model)}>
          {toPascalCase(model.name)}
        </Option>
      )}
    </OptGroup>
  );

  const sizeGroup = props.sizes && (
    <OptGroup label={esES.JAMB.SIZE}>
      {props.sizes.map(size =>
        <Option key={size.id} value={JSON.stringify(size)}>
          {toPascalCase(size.id)}
        </Option>
      )}
    </OptGroup>
  );

  return (
    <Form
      form={form}
      onFinish={handleSubmit}
      layout="vertical"
    >
      <Form.Item
        name="name"
        label={esES.JAMB.NAME}
        rules={[{ required: true, message: esES.JAMB.MESSAGE_EMPTY_NAME }]}
      >
        <Input 
          prefix={<BankOutlined />}
          onChange={(e) => {
            handleInputChange('name', e.target.value);
          }}
          placeholder={esES.JAMB.NAME}
        />
      </Form.Item>
      
      <Form.Item
        name="price"
        label={esES.JAMB.PRICE}
        rules={[{ required: true, message: esES.JAMB.MESSAGE_EMPTY_PRICE }]}
      >
        <InputNumber 
          style={{ width: '100%' }}
          onChange={(value) => {
            handlePriceChange(value);
          }}
          placeholder={esES.JAMB.PRICE}
        />
      </Form.Item>
      
      <Form.Item
        name="size"
        label={esES.JAMB.SIZE}
        rules={[{ required: true, message: esES.JAMB.MESSAGE_EMPTY_SIZE }]}
      >
        <Select 
          showSearch
          allowClear={true}
          onChange={handleSizeChange}
          placeholder={esES.JAMB.SIZE}
        >
          {sizeGroup}
        </Select>
      </Form.Item>
      
      <Form.Item
        name="model"
        label={esES.JAMB.MODEL}
        rules={[{ required: true, message: esES.JAMB.MESSAGE_EMPTY_MODEL }]}
      >
        <Select 
          showSearch
          allowClear={true}
          onChange={handleModelChange}
          placeholder={esES.JAMB.MODEL}
        >
          {modelGroup}
        </Select>
      </Form.Item>
      
      <Form.Item
        name="pathImage"
        valuePropName="fileList"
        getValueFromEvent={normFile}
      >
        <Upload.Dragger name="pathImage" action="/upload.do">
          <p className="ant-upload-drag-icon">
            <InboxOutlined />
          </p>
          <p className="ant-upload-text">{esES.JAMB.IMAGE_DESCRIPTION}</p>
          <p className="ant-upload-hint">{esES.JAMB.IMAGE_WARNING}</p>
        </Upload.Dragger>
      </Form.Item>
      
      <Form.Item
        name="description"
        label={esES.JAMB.DESCRIPTION}
      >
        <TextArea 
          rows={2}
          onChange={(e) => {
            handleInputChange('description', e.target.value);
          }}
          placeholder={esES.JAMB.DESCRIPTION}
        />
      </Form.Item>
      
      <Form.Item>
        <Button type="primary" htmlType="submit" block>
          {esES.JAMB.SAVE}
        </Button>
      </Form.Item>
    </Form>
  );
};

export default FormInvoiceConfig;