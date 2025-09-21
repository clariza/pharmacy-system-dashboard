import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Form, Input, Button } from 'antd';
import { UnderlineOutlined, HomeOutlined, PhoneOutlined } from '@ant-design/icons';
import esES from './es_ES.json';

const { TextArea } = Input;

const WarehouseForm = ({ defaultData, save }) => {
  const [form] = Form.useForm();
  
  const emptyWarehouse = useMemo(() => ({
    id: '',
    name: '',
    phone: '',
    address: '',
    description: ''
  }), []);

  const [warehouse, setWarehouse] = useState(emptyWarehouse);
  const isNew = useMemo(() => !defaultData, [defaultData]);

  const generateInitialState = useCallback((data) => {
    return data || emptyWarehouse;
  }, [emptyWarehouse]);

  // Sincronizar estado cuando cambian los defaultData
  useEffect(() => {
    const newData = generateInitialState(defaultData);
    setWarehouse(newData);
    form.setFieldsValue(newData);
  }, [defaultData, form, generateInitialState]);

  const handleSubmit = useCallback(async (values) => {
    if (save && typeof save === 'function') {
      const dataToSave = { ...warehouse, ...values };
      save(dataToSave, isNew);
      
      if (isNew) {
        handleReset();
      }
    }
  }, [save, warehouse, isNew]);

  const handleValuesChange = useCallback((changedFields, allFields) => {
    setWarehouse(prevWarehouse => ({ ...prevWarehouse, ...allFields }));
  }, []);

  const handleReset = useCallback(() => {
    setWarehouse(emptyWarehouse);
    form.resetFields();
  }, [form, emptyWarehouse]);

  const handleUpperCaseInput = useCallback((e) => {
    e.target.value = e.target.value.toUpperCase();
  }, []);

  return (
    <Form
      form={form}
      onFinish={handleSubmit}
      onValuesChange={handleValuesChange}
      layout="vertical"
      initialValues={warehouse}
    >
      <Form.Item
        name="name"
        rules={[
          {
            required: true,
            message: esES.WAREHOUSE.FORM.MESSAGE_EMPTY_FIELD
          }
        ]}
      >
        <Input
          onInput={handleUpperCaseInput}
          prefix={<UnderlineOutlined />}
          placeholder={esES.WAREHOUSE.NAME}
        />
      </Form.Item>

      <Form.Item name="address">
        <Input
          onInput={handleUpperCaseInput}
          prefix={<HomeOutlined />}
          placeholder={esES.WAREHOUSE.ADDRESS}
        />
      </Form.Item>

      <Form.Item name="phone">
        <Input
          onInput={handleUpperCaseInput}
          prefix={<PhoneOutlined />}
          placeholder={esES.WAREHOUSE.PHONE}
        />
      </Form.Item>

      <Form.Item name="description">
        <TextArea
          rows={2}
          placeholder={esES.WAREHOUSE.DESCRIPTION}
        />
      </Form.Item>

      <Form.Item>
        <Button type="primary" block htmlType="submit">
          {esES.WAREHOUSE.FORM.SAVE}
        </Button>
      </Form.Item>
    </Form>
  );
};

export default WarehouseForm;