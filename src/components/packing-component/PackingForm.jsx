import React, { useState, useEffect } from 'react';
import { Form, Input, Button, message } from 'antd';
import { UnderlineOutlined } from '@ant-design/icons';
import esES from './es_ES.json';

function PackingForm(props) {
  const { TextArea } = Input;
  const [form] = Form.useForm();
  const emptyPacking = { id: '', name: '', description: '' };

  const [isNew] = useState(props.defaultData === undefined);
  const [packing, setPacking] = useState(emptyPacking);

  useEffect(() => {
    const initialData = props.defaultData ? props.defaultData : emptyPacking;
    setPacking(initialData);
    form.setFieldsValue(initialData);
  }, [props.defaultData, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const save = props.save;
      
      if (save && typeof save === 'function') {
        const updatedPacking = {
          ...packing,
          ...values
        };
        save(updatedPacking, isNew);
        if (isNew) {
          handleReset();
        }
      }
    } catch (error) {
      message.error(esES.PACKING.FORM.MESSAGE_VALIDATION_ERROR);
    }
  };

  const handleReset = () => {
    setPacking(emptyPacking);
    form.resetFields();
  };

  const handleInputChange = (changedFields) => {
    setPacking(prev => ({
      ...prev,
      ...changedFields
    }));
  };

  return (
    <Form
      form={form}
      onFinish={handleSubmit}
      onValuesChange={handleInputChange}
      layout="vertical"
      initialValues={packing}
    >
      <Form.Item
        name="name"
        label={esES.PACKING.NAME}
        rules={[{ required: true, message: esES.PACKING.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <Input 
          onInput={e => e.target.value = e.target.value.toUpperCase()}  
          prefix={<UnderlineOutlined />} 
          placeholder={esES.PACKING.NAME}
        />
      </Form.Item>
      <Form.Item
        name="description"
        label={esES.PACKING.DESCRIPTION}
      >
        <TextArea 
          rows={2} 
          placeholder={esES.PACKING.DESCRIPTION} 
        />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit" block>
          {esES.PACKING.FORM.SAVE}
        </Button>
      </Form.Item>
    </Form>
  );
}

export default PackingForm;