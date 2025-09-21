import React, { useState, useEffect } from 'react';
import { Form, Input, Button, message } from 'antd';
import { AuditOutlined, FontColorsOutlined } from '@ant-design/icons';
import esES from '../../assets/i18n/es_ES.json';

const { TextArea } = Input;

const FormResource = ({ defaultData, save }) => {
  const [form] = Form.useForm();
  const [isPending, setPending] = useState(false);
  const isNew = !defaultData;
  
  // Inicializar el estado del formulario
  useEffect(() => {
    if (defaultData) {
      form.setFieldsValue(defaultData);
    } else {
      form.resetFields();
    }
  }, [defaultData, form]);

  const handleSubmit = async (values) => {
    setPending(true);
    try {
      await save(values, isNew);
      if (isNew) {
        handleReset();
      }
      message.success(esES.RESOURCE.SAVE_SUCCESS);
    } catch (error) {
      message.error(error.message || esES.RESOURCE.SAVE_ERROR);
    } finally {
      setPending(false);
    }
  };

  const handleReset = () => {
    form.resetFields();
  };

  return (
    <Form
      form={form}
      onFinish={handleSubmit}
      layout="vertical"
      initialValues={
        defaultData || {
          name: '',
          title: '',
          description: ''
        }
      }
    >
      <Form.Item
        name="name"
        label={esES.RESOURCE.NAME}
        rules={[
          { required: true, message: esES.RESOURCE.MESSAGE_EMPTY_NAME }
        ]}
      >
        <Input 
          autoComplete="off" 
          prefix={<AuditOutlined />} 
          placeholder={esES.RESOURCE.NAME}
        />
      </Form.Item>
      
      <Form.Item
        name="title"
        label={esES.RESOURCE.TITLE}
        rules={[
          { required: true, message: esES.RESOURCE.MESSAGE_EMPTY_NAME }
        ]}
      >
        <Input 
          autoComplete="off" 
          prefix={<FontColorsOutlined />} 
          placeholder={esES.RESOURCE.TITLE}
        />
      </Form.Item>
      
      <Form.Item
        name="description"
        label={esES.RESOURCE.DESCRIPTION}
      >
        <TextArea 
          rows={2} 
          placeholder={esES.RESOURCE.DESCRIPTION} 
        />
      </Form.Item>
      
      <Form.Item>
        <Button 
          type="primary" 
          htmlType="submit" 
          loading={isPending}
          block
        >
          {esES.RESOURCE.SAVE}
        </Button>
        
        {isNew && (
          <Button 
            style={{ marginTop: '10px' }}
            onClick={handleReset}
            block
          >
            {esES.RESOURCE.RESET}
          </Button>
        )}
      </Form.Item>
    </Form>
  );
};

export default FormResource;