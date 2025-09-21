import React, { useState, useEffect } from 'react';
import { Form, Input, Button, message } from 'antd';
import { AuditOutlined } from '@ant-design/icons';
import esES from './es_ES.json';

const { TextArea } = Input;

const FormRole = ({ defaultData, save }) => {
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
      // Convertir el nombre a mayúsculas
      const processedValues = {
        ...values,
        name: values.name.toUpperCase()
      };
      
      await save(processedValues, isNew);
      
      if (isNew) {
        handleReset();
      }
      
      message.success(esES.ROLE.FORM.SAVE_SUCCESS || 'Guardado exitosamente');
    } catch (error) {
      message.error(error.message || esES.ROLE.FORM.SAVE_ERROR || 'Error al guardar');
    } finally {
      setPending(false);
    }
  };

  const handleReset = () => {
    form.resetFields();
  };

  // Función para normalizar el campo name a mayúsculas
  const toUpperCaseNormalize = (value) => {
    return value ? value.toUpperCase() : value;
  };

  return (
    <Form
      form={form}
      onFinish={handleSubmit}
      layout="vertical"
      initialValues={
        defaultData || {
          name: '',
          description: ''
        }
      }
    >
      <Form.Item
        name="name"
        label={esES.ROLE.NAME}
        rules={[
          { 
            required: true, 
            message: esES.ROLE.FORM.MESSAGE_EMPTY_FIELD 
          },
          {
            validator: (_, value) => {
              if (value && value !== value.toUpperCase()) {
                return Promise.reject(new Error('El nombre debe estar en mayúsculas'));
              }
              return Promise.resolve();
            }
          }
        ]}
        normalize={toUpperCaseNormalize}
      >
        <Input 
          autoComplete="off" 
          prefix={<AuditOutlined />} 
          placeholder={esES.ROLE.NAME}
          style={{ textTransform: 'uppercase' }}
        />
      </Form.Item>
      
      <Form.Item
        name="description"
        label={esES.ROLE.DESCRIPTION}
      >
        <TextArea 
          rows={2} 
          placeholder={esES.ROLE.DESCRIPTION} 
        />
      </Form.Item>
      
      <Form.Item>
        <Button 
          type="primary" 
          htmlType="submit" 
          loading={isPending}
          block
        >
          {esES.ROLE.FORM.SAVE}
        </Button>
        
        {isNew && (
          <Button 
            style={{ marginTop: '10px' }}
            onClick={handleReset}
            block
          >
            {esES.ROLE.FORM.RESET || 'Limpiar'}
          </Button>
        )}
      </Form.Item>
    </Form>
  );
};

export default FormRole;