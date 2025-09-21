import React, { useState, useMemo, useCallback } from 'react';
import { Form, Input, Button } from 'antd';
import { 
  AuditOutlined, 
  FileTextOutlined, 
  HomeOutlined, 
  PhoneOutlined, 
  SolutionOutlined 
} from '@ant-design/icons';
import esES from './es_ES.json';

const { TextArea } = Input;

const FormProvider = ({ defaultData, save }) => {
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

  // Handler para convertir texto a mayúsculas mientras se escribe
  const handleInputUppercase = (e) => {
    e.target.value = e.target.value.toUpperCase();
    // Forzar la actualización del campo en el formulario
    form.setFieldsValue({ [e.target.name]: e.target.value });
  };

  return (
    <Form 
      form={form}
      onFinish={handleSubmit}
      layout="vertical"
      initialValues={{
        name: defaultData?.name || '',
        nit: defaultData?.nit || '',
        address: defaultData?.address || '',
        phone: defaultData?.phone || '',
        saler: defaultData?.saler || '',
        description: defaultData?.description || ''
      }}
    >
      <Form.Item
        name="name"
        label={esES.PROVIDER.NAME}
        rules={[{required: true, message: esES.PROVIDER.FORM.MESSAGE_EMPTY_FIELD}]}
      >
        <Input 
          prefix={<AuditOutlined />} 
          name="name"
          onInput={handleInputUppercase}
          placeholder={esES.PROVIDER.NAME}
        />
      </Form.Item>

      <Form.Item
        name="nit"
        label={esES.PROVIDER.NIT}
      >
        <Input 
          prefix={<FileTextOutlined />} 
          name="nit"
          onInput={handleInputUppercase}
          placeholder={esES.PROVIDER.NIT}
        />
      </Form.Item>

      <Form.Item
        name="address"
        label={esES.PROVIDER.ADDRESS}
      >
        <Input 
          prefix={<HomeOutlined />} 
          name="address"
          onInput={handleInputUppercase}
          placeholder={esES.PROVIDER.ADDRESS}
        />
      </Form.Item>

      <Form.Item
        name="phone"
        label={esES.PROVIDER.PHONE}
      >
        <Input 
          prefix={<PhoneOutlined />} 
          name="phone"
          onInput={handleInputUppercase}
          placeholder={esES.PROVIDER.PHONE}
        />
      </Form.Item>

      <Form.Item
        name="saler"
        label={esES.PROVIDER.SALER}
      >
        <Input 
          prefix={<SolutionOutlined />} 
          name="saler"
          onInput={handleInputUppercase}
          placeholder={esES.PROVIDER.SALER}
        />
      </Form.Item>

      <Form.Item
        name="description"
        label={esES.PROVIDER.DESCRIPTION}
      >
        <TextArea 
          rows={2} 
          name="description" 
          placeholder={esES.PROVIDER.DESCRIPTION} 
        />
      </Form.Item>

      <Form.Item>
        <Button 
          type="primary" 
          block 
          htmlType="submit"
          loading={loading}
        >
          {esES.PROVIDER.FORM.SAVE}
        </Button>
      </Form.Item>
    </Form>
  );
};

export default FormProvider;