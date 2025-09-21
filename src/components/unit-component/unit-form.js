import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Form, Input, Button } from 'antd';
import { UnderlineOutlined } from '@ant-design/icons';
import esES from './es_ES.json';

const { TextArea } = Input;

const FormUnit = ({ defaultData, save }) => {
  const [form] = Form.useForm();
  const [formData, setFormData] = useState(() => generateInitialState(defaultData));

  const isNew = useMemo(() => !defaultData, [defaultData]);

  function generateInitialState(data) {
    return data || {
      id: '',
      name: '',
      description: ''
    };
  }

  // Sincronizar estado cuando cambian los defaultData
  useEffect(() => {
    const newData = generateInitialState(defaultData);
    setFormData(newData);
    form.setFieldsValue(newData);
  }, [defaultData, form]);

  const handleSubmit = useCallback(async (values) => {
    if (save && typeof save === 'function') {
      const dataToSave = { ...formData, ...values };
      save(dataToSave, isNew);
      
      if (isNew) {
        handleReset();
      }
    }
  }, [save, formData, isNew]);

  const handleInputChange = useCallback((changedFields, allFields) => {
    const newData = {};
    Object.keys(allFields).forEach(key => {
      newData[key] = allFields[key];
    });
    setFormData(prevData => ({ ...prevData, ...newData }));
  }, []);

  const handleReset = useCallback(() => {
    const resetData = {
      id: '',
      name: '',
      description: ''
    };
    setFormData(resetData);
    form.resetFields();
  }, [form]);

  const handleNameInput = useCallback((e) => {
    e.target.value = e.target.value.toUpperCase();
  }, []);

  return (
    <Form
      form={form}
      onFinish={handleSubmit}
      onValuesChange={handleInputChange}
      layout="vertical"
      initialValues={formData}
    >
      <Form.Item
        name="name"
        rules={[
          {
            required: true,
            message: esES.UNIT.FORM.MESSAGE_EMPTY_FIELD
          }
        ]}
      >
        <Input
          onInput={handleNameInput}
          prefix={<UnderlineOutlined />}
          placeholder={esES.UNIT.NAME}
        />
      </Form.Item>

      <Form.Item name="description">
        <TextArea
          rows={2}
          placeholder={esES.UNIT.DESCRIPTION}
        />
      </Form.Item>

      <Form.Item>
        <Button type="primary" block htmlType="submit">
          {esES.UNIT.FORM.SAVE}
        </Button>
      </Form.Item>
    </Form>
  );
};

export default FormUnit;