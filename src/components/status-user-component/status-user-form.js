import { useState, useEffect } from 'react';
import { Form, Input, Button } from 'antd';
import { TagOutlined } from '@ant-design/icons';
import esES from './es_ES.json';

const { TextArea } = Input;

export default function FormStatusUser({ defaultData, save }) {
  const [form] = Form.useForm();
  const [isPending, setPending] = useState(false);
  const isNew = !defaultData;

  // Inicializar el formulario con datos por defecto
  useEffect(() => {
    if (defaultData) {
      form.setFieldsValue(defaultData);
    } else {
      form.setFieldsValue({
        id: '',
        name: undefined,
        description: undefined
      });
    }
  }, [defaultData, form]);

  const handleSubmit = async (values) => {
    if (save && typeof save === 'function') {
      setPending(true);
      try {
        await save(values, isNew);
        if (isNew) {
          handleReset();
        }
      } catch (error) {
        console.error('Error saving data:', error);
      } finally {
        setPending(false);
      }
    }
  };

  const handleReset = () => {
    form.resetFields();
  };

  const handleInputChange = (e) => {
    if (e.target.name === 'name') {
      e.target.value = e.target.value.toUpperCase();
    }
  };

  return (
    <Form
      form={form}
      onFinish={handleSubmit}
      onValuesChange={(changedValues, allValues) => {
        // Manejar cambios si es necesario
      }}
      layout="vertical"
      initialValues={defaultData || { id: '', name: '', description: '' }}
    >
      <Form.Item
        name="name"
        label={esES.STATUS_USER.NAME}
        rules={[{ required: true, message: esES.STATUS_USER.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <Input 
          onInput={handleInputChange}
          prefix={<TagOutlined />}
          placeholder={esES.STATUS_USER.NAME}
        />
      </Form.Item>
      <Form.Item
        name="description"
        label={esES.STATUS_USER.DESCRIPTION}
      >
        <TextArea 
          rows={2} 
          placeholder={esES.STATUS_USER.DESCRIPTION}
        />
      </Form.Item>
      <Form.Item>
        <Button 
          type="primary" 
          htmlType="submit" 
          block
          loading={isPending}
        >
          {esES.STATUS_USER.FORM.SAVE}
        </Button>
      </Form.Item>
    </Form>
  );
}