import React, { useState, useEffect } from 'react';
import { Form, Input, InputNumber, Button, Select } from 'antd';
import { 
  UserOutlined, 
  IdcardOutlined, 
  HomeOutlined, 
  PhoneOutlined, 
  MailOutlined 
} from '@ant-design/icons';
import esES from './es_ES.json';

const { Option, OptGroup } = Select;

const FormClient = (props) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [isNew, setIsNew] = useState(!props.defaultData);

  useEffect(() => {
    if (props.defaultData) {
      form.setFieldsValue(props.defaultData);
    } else {
      form.resetFields();
    }
    setIsNew(!props.defaultData);
  }, [props.defaultData, form]);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      if (props.save && typeof props.save === 'function') {
        await props.save(values, isNew);
        if (isNew) {
          form.resetFields();
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const typeGroup = (
    props.typeClients && (
      <OptGroup label={esES.CLIENT.TYPE}>
        {props.typeClients.map(type => (
          <Option key={type.id} value={type.id}>
            {type.name}
          </Option>
        ))}
      </OptGroup>
    )
  );

  return (
    <Form
      form={form}
      onFinish={onFinish}
      layout="vertical"
      initialValues={props.defaultData || {
        name: '',
        documentIdentifier: undefined,
        typeClientId: undefined,
        address: undefined,
        phone: undefined,
        email: undefined
      }}
    >
      <Form.Item
        name="name"
        label={esES.CLIENT.NAME}
        rules={[{ required: true, message: esES.CLIENT.MESSAGE_EMPTY_NAME }]}
      >
        <Input 
          onInput={e => e.target.value = e.target.value.toUpperCase()}  
          prefix={<UserOutlined />} 
          placeholder={esES.CLIENT.NAME}
        />
      </Form.Item>
      <Form.Item
        name="documentIdentifier"
        label={esES.CLIENT.DOCUMENT}
      >
        <InputNumber 
          prefix={<IdcardOutlined />} 
          style={{ width: '100%' }} 
          placeholder={esES.CLIENT.DOCUMENT}
        />
      </Form.Item>
      <Form.Item
        name="typeClientId"
        label={esES.CLIENT.TYPE}
        rules={[{ required: true, message: esES.CLIENT.MESSAGE_EMPTY_TYPE }]}
      >
        <Select 
          showSearch
          allowClear={true}
          optionFilterProp="children"
          placeholder={esES.CLIENT.TYPE}
        >
          {typeGroup}
        </Select>
      </Form.Item>
      <Form.Item
        name="address"
        label={esES.CLIENT.ADDRESS}
      >
        <Input
          onInput={e => e.target.value = e.target.value.toUpperCase()}   
          prefix={<HomeOutlined />} 
          placeholder={esES.CLIENT.ADDRESS}
        />
      </Form.Item>
      <Form.Item
        name="phone"
        label={esES.CLIENT.PHONE}
      >
        <Input 
          onInput={e => e.target.value = e.target.value.toUpperCase()}  
          prefix={<PhoneOutlined />} 
          placeholder={esES.CLIENT.PHONE}
        />
      </Form.Item>
      <Form.Item
        name="email"
        label={esES.CLIENT.EMAIL}
      >
        <Input 
          prefix={<MailOutlined />} 
          placeholder={esES.CLIENT.EMAIL}
        />
      </Form.Item>
      <Form.Item>
        <Button 
          type="primary" 
          loading={loading} 
          block 
          htmlType="submit"
        >
          {esES.CLIENT.SAVE}
        </Button>
      </Form.Item>
    </Form>
  );
};

export default FormClient;