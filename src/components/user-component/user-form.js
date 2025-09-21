import React, { useState, useEffect } from 'react';
import { Form, Input, Button, Select, Space } from 'antd';
import { UserOutlined, HomeOutlined, PhoneOutlined } from '@ant-design/icons';
import esES from './es_ES.json';
import { toPascalCase } from '../common/r-util';

const { Option, OptGroup } = Select;

const FormUser = ({ defaultData, save, roles, warehouses, statusUsers }) => {
  const [form] = Form.useForm();
  const [isNew, setIsNew] = useState(!defaultData);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (defaultData) {
      form.setFieldsValue(defaultData);
      setIsNew(false);
    } else {
      form.resetFields();
      setIsNew(true);
    }
  }, [defaultData, form]);

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      if (save && typeof save === 'function') {
        await save(values, isNew);
        if (isNew) {
          handleReset();
        }
      }
    } catch (error) {
      console.error('Error saving user:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    form.resetFields();
    setIsNew(true);
  };

  const roleGroup = roles && (
    <OptGroup label={esES.USER.ROLES}>
      {roles.map(role => (
        <Option key={role.id} value={role.id}>
          {toPascalCase(role.name)}
        </Option>
      ))}
    </OptGroup>
  );

  const warehouseGroup = warehouses && (
    <OptGroup label={esES.USER.WAREHOUSE}>
      {warehouses.map(warehouse => (
        <Option key={warehouse.id} value={warehouse.id}>
          {toPascalCase(warehouse.name)}
        </Option>
      ))}
    </OptGroup>
  );

  const statusUserGroup = statusUsers && (
    <OptGroup label={esES.USER.STATUS}>
      {statusUsers.map(statusUser => (
        <Option key={statusUser.id} value={statusUser.id}>
          {toPascalCase(statusUser.name)}
        </Option>
      ))}
    </OptGroup>
  );

  return (
    <Form
      form={form}
      onFinish={handleSubmit}
      layout="vertical"
      initialValues={{
        name: defaultData?.name || '',
        username: defaultData?.username || '',
        password: '',
        roleId: defaultData?.roleId || undefined,
        warehouseId: defaultData?.warehouseId || undefined,
        statusUserId: defaultData?.statusUserId || undefined,
        address: defaultData?.address || '',
        phone: defaultData?.phone || ''
      }}
    >
      <Form.Item
        name="name"
        label={esES.USER.NAME}
        rules={[{ required: true, message: esES.USER.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <Input 
          onInput={e => e.target.value = e.target.value.toUpperCase()}  
          prefix={<UserOutlined />} 
          placeholder={esES.USER.NAME}
        />
      </Form.Item>
      
      <Form.Item
        name="username"
        label={esES.USER.USERNAME}
        rules={[{ required: true, message: esES.USER.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <Input 
          prefix={<UserOutlined />} 
          placeholder={esES.USER.USERNAME}
        />
      </Form.Item>
      
      <Form.Item
        name="password"
        label={esES.USER.PASSWORD}
        rules={[
          { required: isNew, message: esES.USER.FORM.MESSAGE_EMPTY_FIELD },
          { whitespace: true, message: esES.USER.FORM.MESSAGE_EMPTY_FIELD },
          { min: 5, message: esES.USER.FORM.MESSAGE_MIN_LENGTH }
        ]}
      >
        <Input.Password 
          prefix={<UserOutlined />} 
          placeholder={esES.USER.PASSWORD} 
        />
      </Form.Item>
      
      <Form.Item
        name="roleId"
        label={esES.USER.ROLE}
        rules={[{ required: true, message: esES.USER.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <Select
          showSearch
          allowClear={true}
          placeholder={esES.USER.ROLE}
          optionFilterProp="children"
          filterOption={(input, option) =>
            option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
          }
        >
          {roleGroup}
        </Select>
      </Form.Item>
      
      <Form.Item
        name="warehouseId"
        label={esES.USER.WAREHOUSE}
        rules={[{ required: true, message: esES.USER.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <Select
          showSearch
          allowClear={true}
          placeholder={esES.USER.WAREHOUSE}
          optionFilterProp="children"
          filterOption={(input, option) =>
            option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
          }
        >
          {warehouseGroup}
        </Select>
      </Form.Item>
      
      <Form.Item
        name="statusUserId"
        label={esES.USER.STATUS}
        rules={[{ required: true, message: esES.USER.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <Select
          showSearch
          allowClear={true}
          placeholder={esES.USER.STATUS}
          optionFilterProp="children"
          filterOption={(input, option) =>
            option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
          }
        >
          {statusUserGroup}
        </Select>
      </Form.Item>
      
      <Form.Item
        name="address"
        label={esES.USER.ADDRESS}
        rules={[{ required: true, message: esES.USER.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <Input 
          onInput={e => e.target.value = e.target.value.toUpperCase()}  
          prefix={<HomeOutlined />} 
          placeholder={esES.USER.ADDRESS}
        />
      </Form.Item>
      
      <Form.Item
        name="phone"
        label={esES.USER.PHONE}
        rules={[{ required: true, message: esES.USER.FORM.MESSAGE_EMPTY_FIELD }]}
      >
        <Input 
          onInput={e => e.target.value = e.target.value.toUpperCase()}  
          prefix={<PhoneOutlined />} 
          placeholder={esES.USER.PHONE}
        />
      </Form.Item>
      
      <Form.Item>
        <Space>
          <Button type="primary" htmlType="submit" loading={loading}>
            {esES.USER.FORM.SAVE}
          </Button>
          <Button htmlType="button" onClick={handleReset}>
            {esES.USER.FORM.RESET}
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );
};

export default FormUser;