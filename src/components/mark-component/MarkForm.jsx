import React, { useState, useEffect } from 'react';
import { Form, Input, Button } from 'antd';
import { UnderlineOutlined } from '@ant-design/icons';
import esES from './es_ES.json';

const MarkForm = (props) => {
  const { TextArea } = Input;
  const [form] = Form.useForm();
  const emptyMark = { id: '', name: '', description: '' };
  const [mark, setMark] = useState(emptyMark);

  const isNew = props.defaultData === undefined;

  useEffect(() => {
    if (props.defaultData) {
      setMark(props.defaultData);
      form.setFieldsValue(props.defaultData);
    }
  }, [props.defaultData, form]);

  const handleSubmit = async (values) => {
    try {
      await form.validateFields();
      if (props.save && typeof props.save === 'function') {
        props.save(values, isNew);
        if (isNew) {
          handleReset();
        }
      }
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  const handleInputChange = (changedValues, allValues) => {
    setMark(prev => ({ ...prev, ...allValues }));
  };

  const handleReset = () => {
    setMark(emptyMark);
    form.resetFields();
  };

  const normalizeUpperCase = (value) => {
    return value ? value.toUpperCase() : value;
  };

  return (
    <Form
      form={form}
      onFinish={handleSubmit}
      onValuesChange={handleInputChange}
      layout="vertical"
      initialValues={mark}
    >
      <Form.Item
        name="name"
        label={esES.MARK.NAME}
        rules={[{ required: true, message: esES.MARK.FORM.MESSAGE_EMPTY_FIELD }]}
        normalize={normalizeUpperCase}
      >
        <Input 
          prefix={<UnderlineOutlined />}
          placeholder={esES.MARK.NAME}
        />
      </Form.Item>
      
      <Form.Item
        name="description"
        label={esES.MARK.DESCRIPTION}
      >
        <TextArea 
          rows={2}
          placeholder={esES.MARK.DESCRIPTION}
        />
      </Form.Item>
      
      <Form.Item>
        <Button type="primary" htmlType="submit" block>
          {esES.MARK.FORM.SAVE}
        </Button>
      </Form.Item>
    </Form>
  );
};

export default MarkForm;