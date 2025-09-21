import { useState, useEffect } from 'react';
import { Form, Input, Button } from 'antd';
import { TagOutlined, PercentageOutlined } from '@ant-design/icons';
import esES from './es_ES.json';

const { TextArea } = Input;

function FormTypeClient({ defaultData, save }) {
  const [form] = Form.useForm();
  const [isNew, setIsNew] = useState(!defaultData);

  useEffect(() => {
    if (defaultData) {
      form.setFieldsValue(defaultData);
      setIsNew(false);
    } else {
      form.resetFields();
      setIsNew(true);
    }
  }, [defaultData, form]);

  const handleSubmit = (values) => {
    if (save && typeof save === 'function') {
      save(values, isNew);
      if (isNew) {
        handleReset();
      }
    }
  };

  const handleReset = () => {
    form.resetFields();
    setIsNew(true);
  };

  const toUpperCase = (e) => {
    e.target.value = e.target.value.toUpperCase();
  };

  return (
    <Form
      form={form}
      onFinish={handleSubmit}
      layout="vertical"
      initialValues={
        defaultData || {
          id: '',
          discount: undefined,
          name: undefined,
          description: undefined
        }
      }
    >
      <Form.Item
        name="name"
        rules={[{ required: true, message: esES.CLIENT_TYPE.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <Input
          onInput={toUpperCase}
          prefix={<TagOutlined />}
          placeholder={esES.CLIENT_TYPE.NAME}
        />
      </Form.Item>
      <Form.Item
        name="discount"
        rules={[{ required: true, message: esES.CLIENT_TYPE.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <Input
          prefix={<PercentageOutlined />}
          placeholder={esES.CLIENT_TYPE.DISCOUNT}
        />
      </Form.Item>
      <Form.Item
        name="description"
      >
        <TextArea 
          rows={2} 
          placeholder={esES.CLIENT_TYPE.DESCRIPTION} 
        />
      </Form.Item>
      <Form.Item>
        <Button type="primary" block htmlType="submit">
          {esES.CLIENT_TYPE.FORM.SAVE}
        </Button>
      </Form.Item>
    </Form>
  );
}

export default FormTypeClient;