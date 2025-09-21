import React, { useState, useEffect } from 'react';
import { Form, Input, Button, Select, Space } from 'antd';
import {
  BookOutlined,
  ExperimentOutlined,
  BarcodeOutlined,
  SaveOutlined,
  UndoOutlined
} from '@ant-design/icons';
import esES from './es_ES.json';

const { TextArea } = Input;
const { Option, OptGroup } = Select;

const FormProduct = ({ defaultData, marks, save }) => {
  const [form] = Form.useForm();
  const [isNew, setIsNew] = useState(!defaultData);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIsNew(!defaultData);
    if (defaultData) {
      form.setFieldsValue(defaultData);
    } else {
      form.resetFields();
    }
  }, [defaultData, form]);

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      if (save && typeof save === 'function') {
        await save(values, isNew);
        if (isNew) {
          handleReset();
        }
      }
    } catch (error) {
      console.error('Error saving product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    form.resetFields();
  };

  const handleInputUpperCase = (e) => {
    const { value } = e.target;
    e.target.value = value.toUpperCase();
  };

  const markGroup = marks && (
    <OptGroup label={esES.PRODUCT.MARK}>
      {marks.map(mark => (
        <Option key={mark.id} value={mark.id}>
          {mark.name}
        </Option>
      ))}
    </OptGroup>
  );

  return (
    <Form
      form={form}
      onFinish={handleSubmit}
      layout="vertical"
      initialValues={defaultData || {
        id: '',
        name: '',
        active: '',
        markId: undefined,
        barcode: '',
        description: ''
      }}
    >
      <Form.Item
        name="name"
        label={esES.PRODUCT.NAME}
        rules={[{ required: true, message: esES.PRODUCT.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <Input 
          prefix={<BookOutlined />} 
          onInput={handleInputUpperCase}
          placeholder={esES.PRODUCT.NAME}
        />
      </Form.Item>
      
      <Form.Item
        name="active"
        label={esES.PRODUCT.ACTIVE}
      >
        <Input 
          prefix={<ExperimentOutlined />} 
          onInput={handleInputUpperCase}
          placeholder={esES.PRODUCT.ACTIVE}
        />
      </Form.Item>
      
      <Form.Item
        name="barcode"
        label={esES.PRODUCT.BARCODE}
      >
        <Input
          prefix={<BarcodeOutlined />} 
          onInput={handleInputUpperCase}
          placeholder={esES.PRODUCT.BARCODE}
        />
      </Form.Item>
      
      <Form.Item
        name="markId"
        label={esES.PRODUCT.MARK}
        rules={[{ required: true, message: esES.PRODUCT.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <Select 
          showSearch
          allowClear
          placeholder={esES.PRODUCT.MARK}
          optionFilterProp="children"
          filterOption={(input, option) => {
            return option.children
              .toString()
              .toLowerCase()
              .includes(input.toLowerCase());
          }}
        >
          {markGroup}
        </Select>
      </Form.Item>
      
      <Form.Item
        name="description"
        label={esES.PRODUCT.DESCRIPTION}
      >
        <TextArea rows={3} placeholder={esES.PRODUCT.DESCRIPTION} />
      </Form.Item>
      
      <Form.Item>
        <Space>
          <Button 
            type="primary" 
            htmlType="submit" 
            icon={<SaveOutlined />}
            loading={loading}
          >
            {esES.PRODUCT.FORM.SAVE}
          </Button>
          <Button 
            htmlType="button" 
            onClick={handleReset}
            icon={<UndoOutlined />}
          >
            {esES.PRODUCT.FORM.RESET}
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );
};

export default FormProduct;