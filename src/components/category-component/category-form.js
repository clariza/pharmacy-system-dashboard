import React, { useState, useEffect } from 'react';
import { Form, Input, Button } from 'antd';
import { BankOutlined } from '@ant-design/icons';
import esES from './es_ES.json';

const { TextArea } = Input;

const FormCategory = (props) => {
  const [form] = Form.useForm();
  const [isNew, setIsNew] = useState(!props.defaultData);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (props.defaultData) {
      form.setFieldsValue(props.defaultData);
    } else {
      form.resetFields();
    }
    setIsNew(!props.defaultData);
  }, [props.defaultData, form]);

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      if (props.save && typeof props.save === 'function') {
        await props.save(values, isNew);
        if (isNew) {
          form.resetFields();
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form
      form={form}
      onFinish={handleSubmit}
      layout="vertical"
      initialValues={props.defaultData || {
        name: '',
        description: ''
      }}
    >
      <Form.Item
        name="name"
        label={esES.CATEGORY.NAME}
        rules={[{ required: true, message: esES.CATEGORY.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <Input 
          onInput={e => e.target.value = e.target.value.toUpperCase()}  
          prefix={<BankOutlined />} 
          placeholder={esES.CATEGORY.NAME}
        />
      </Form.Item>
      <Form.Item
        name="description"
        label={esES.CATEGORY.DESCRIPTION}
      >
        <TextArea 
          rows={2} 
          placeholder={esES.CATEGORY.DESCRIPTION} 
        />
      </Form.Item>
      <Form.Item>
        <Button 
          type="primary" 
          loading={loading} 
          block 
          htmlType="submit"
        >
          {esES.CATEGORY.FORM.SAVE}
        </Button>
      </Form.Item>
    </Form>
  );
};

export default FormCategory;