import React, { useState, useEffect } from 'react';
import { Form, Input, Button, Select, Upload, InputNumber } from 'antd';
import { InboxOutlined } from '@ant-design/icons';
import esES from '../../assets/i18n/es_ES.json';
import { toPascalCase } from '../common/r-util';

const { Option, OptGroup } = Select;
const { TextArea } = Input;

const FormInvoice = (props) => {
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
      form.setFieldsValue(props.defaultData);
    }
  }, [props.defaultData, form]);

  const handleSubmit = (values) => {
    const save = props.save;
    if (save && typeof save === 'function') {
      if (isNew) {
        save(values, true);
        handleReset();
      } else {
        save(values, false);
      }
    }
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
    form.setFieldValue('price', value);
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
      initialValues={formData}
    >
      <Form.Item
        name="name"
        label={esES.JAMB.NAME}
        rules={[{ required: true, message: esES.JAMB.MESSAGE_EMPTY_NAME }]}
      >
        <Input placeholder={esES.JAMB.NAME} />
      </Form.Item>
      
      <Form.Item
        name="price"
        label={esES.JAMB.PRICE}
        rules={[{ required: true, message: esES.JAMB.MESSAGE_EMPTY_PRICE }]}
      >
        <InputNumber 
          style={{ width: '100%' }} 
          onChange={handlePriceChange} 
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
        <TextArea rows={2} placeholder={esES.JAMB.DESCRIPTION} />
      </Form.Item>
      
      <Form.Item>
        <Button type="primary" htmlType="submit" block>
          {esES.JAMB.SAVE}
        </Button>
      </Form.Item>
    </Form>
  );
};

export default FormInvoice;