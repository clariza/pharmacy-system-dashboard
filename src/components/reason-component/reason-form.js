import React, { useState, useMemo, useCallback } from 'react';
import { Form, Input, Button } from 'antd';
import { AuditOutlined } from '@ant-design/icons';
import esES from '../../assets/i18n/es_ES.json';

const { TextArea } = Input;

const FormReason = ({ defaultData, save }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [id, setId] = useState('');

  // Determinar si es nuevo registro y establecer ID
  useMemo(() => {
    if (defaultData) {
      setId(defaultData.id || '');
    } else {
      setId('');
    }
  }, [defaultData]);

  // Handler para enviar el formulario
  const handleSubmit = useCallback(async (values) => {
    if (save && typeof save === 'function') {
      setLoading(true);
      try {
        const isNew = !defaultData;
        const dataToSave = { ...values, id };
        
        await save(dataToSave, isNew);
        
        if (isNew) {
          form.resetFields();
          setId('');
        }
      } finally {
        setLoading(false);
      }
    }
  }, [save, defaultData, id, form]);

  // Handler para convertir nombre a mayúsculas
  const handleNameInput = useCallback((e) => {
    const value = e.target.value.toUpperCase();
    form.setFieldsValue({ name: value });
  }, [form]);

  return (
    <Form 
      form={form}
      onFinish={handleSubmit}
      layout="vertical"
      initialValues={{
        name: defaultData?.name || '',
        description: defaultData?.description || ''
      }}
    >
      <Form.Item
        name="name"
        label={esES.REASON.NAME}
        rules={[{required: true, message: esES.REASON.MESSAGE_EMPTY_NAME}]}
      >
        <Input 
          onChange={handleNameInput}
          prefix={<AuditOutlined />} 
          placeholder={esES.REASON.NAME}
        />
      </Form.Item>

      <Form.Item
        name="description"
        label={esES.REASON.DESCRIPTION}
      >
        <TextArea 
          rows={2} 
          placeholder={esES.REASON.DESCRIPTION} 
        />
      </Form.Item>

      <Form.Item>
        <Button 
          type="primary" 
          block 
          htmlType="submit"
          loading={loading}
        >
          {esES.REASON.SAVE}
        </Button>
      </Form.Item>
    </Form>
  );
};

export default FormReason;