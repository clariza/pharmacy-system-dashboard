import { useState, useEffect } from 'react';
import { Form, Input, Button, Select } from 'antd';
import { 
  HddOutlined, 
  LinkOutlined, 
  DatabaseOutlined, 
  UserOutlined, 
  LockOutlined, 
  ToolOutlined 
} from '@ant-design/icons';

const { Option, OptGroup } = Select;
const { TextArea } = Input;

function FormTypeUser({ defaultData, save }) {
  const [form] = Form.useForm();
  const [isNew, setIsNew] = useState(!defaultData);
  const [dbEngine, setDbEngine] = useState(defaultData?.dbEngine || undefined);

  useEffect(() => {
    if (defaultData) {
      form.setFieldsValue(defaultData);
      setDbEngine(defaultData.dbEngine);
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
    setDbEngine(undefined);
    setIsNew(true);
  };

  const handleDbEngineChange = (value) => {
    setDbEngine(value);
    form.setFieldsValue({ dbEngine: value });
  };

  return (
    <Form
      form={form}
      onFinish={handleSubmit}
      layout="vertical"
      initialValues={
        defaultData || {
          id: '',
          dbEngine: undefined,
          serverName: '',
          port: '',
          dataSourceName: '',
          username: '',
          password: '',
          extraParams: '',
          description: ''
        }
      }
    >
      <Form.Item
        name="dbEngine"
        rules={[{ required: true, message: 'Please select Database Engine' }]}
      >
        <Select 
          onChange={handleDbEngineChange} 
          placeholder="Select a Database Engine"
        >
          <OptGroup label="Relational">
            <Option value="mysql">MySql</Option>
            <Option value="sqlserver">SQL Server</Option>
            <Option value="postgresql">PostgreSQL</Option>
          </OptGroup>
          <OptGroup label="Non-Relational">
            <Option value="mongodb">Mongo DB</Option>
          </OptGroup>
        </Select>
      </Form.Item>
      <Form.Item
        name="serverName"
        rules={[{ required: true, message: 'Please enter the server name' }]}
      >
        <Input 
          prefix={<HddOutlined />} 
          placeholder="Server name" 
        />
      </Form.Item>
      <Form.Item
        name="port"
        rules={[{ required: true, message: 'Please enter the port number' }]}
      >
        <Input 
          type="number" 
          prefix={<LinkOutlined />} 
          placeholder="Port number" 
        />
      </Form.Item>
      <Form.Item
        name="dataSourceName"
        rules={[{ required: true, message: 'Please enter the database name' }]}
      >
        <Input 
          prefix={<DatabaseOutlined />} 
          placeholder="Database name" 
        />
      </Form.Item>
      <Form.Item
        name="username"
        rules={[{ required: true, message: 'Please enter the user name' }]}
      >
        <Input 
          prefix={<UserOutlined />} 
          placeholder="User name" 
        />
      </Form.Item>
      <Form.Item
        name="password"
      >
        <Input.Password 
          prefix={<LockOutlined />} 
          placeholder="Password" 
        />
      </Form.Item>
      <Form.Item
        name="extraParams"
      >
        <Input 
          prefix={<ToolOutlined />} 
          placeholder="Extra parameters" 
        />
      </Form.Item>
      <Form.Item
        name="description"
      >
        <TextArea 
          rows={2} 
          placeholder="Description" 
        />
      </Form.Item>
      <Form.Item>
        <Button type="primary" block htmlType="submit">
          Save
        </Button>
      </Form.Item>
    </Form>
  );
}

export default FormTypeUser;