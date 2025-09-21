import { useState, useEffect } from 'react';
import { Form, Input, Button, Descriptions, Card } from 'antd';
import { ContactsTwoTone, ArrowLeftOutlined } from '@ant-design/icons';
import esES from './es_ES.json';

function SettingsForm({ onFetchAllSettings, onSaveEnterpriseName, onSaveNit, settings }) {
  const [form] = Form.useForm();
  const [enterpriseName, setEnterpriseName] = useState('Pharmacy System');
  const [nit, setNit] = useState(0);

  useEffect(() => {
    onFetchAllSettings();
  }, []);

  useEffect(() => {
    if (settings) {
      settings.forEach(s => {
        if (s.name === 'enterpriseName') {
          setEnterpriseName(s.value);
          form.setFieldsValue({ enterpriseName: s.value });
        }

        if (s.name === 'nit') {
          setNit(s.value);
          form.setFieldsValue({ nit: s.value });
        }
      });
    }
  }, [settings, form]);

  function handleSubmit(values) {
    if (onSaveEnterpriseName && onSaveNit) {
      onSaveEnterpriseName(values.enterpriseName);
      onSaveNit(values.nit);
    }
  }

  return (
    <Form
      form={form}
      onFinish={handleSubmit}
      initialValues={{
        enterpriseName: enterpriseName,
        nit: nit
      }}
    >
      <Card 
        title={
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <Button 
              icon={<ArrowLeftOutlined />} 
              onClick={() => window.history.back()}
              style={{ marginRight: '16px' }}
            />
            <div>
              <div style={{ fontWeight: 'bold' }}>{esES.SETTINGS.TITLE}</div>
              <div style={{ fontSize: '14px', color: '#8c8c8c' }}>
                {esES.SETTINGS.SUBTITLE}
              </div>
            </div>
          </div>
        }
        extra={[
          <Button key="save" type="primary" htmlType="submit">
            {esES.SETTINGS.SAVE}
          </Button>,
        ]}
      >
        <Descriptions size="small" column={3}>
          <Descriptions.Item className="label-description-profile" label={esES.SETTINGS.ENTERPRISE}>
            <Form.Item
              name="enterpriseName"
              rules={[{ required: true, message: esES.SETTINGS.MESSAGE_EMPTY_FIELD }]}
            >
              <Input
                style={{ width: '250px' }}
                prefix={<ContactsTwoTone />}
                onChange={(e) => setEnterpriseName(e.target.value)}
                placeholder={esES.SETTINGS.ENTERPRISE}
              />
            </Form.Item>
          </Descriptions.Item>
          <Descriptions.Item className="label-description-profile" label={esES.SETTINGS.NIT}>
            <Form.Item
              name="nit"
            >
              <Input
                prefix={<ContactsTwoTone />}
                onChange={(e) => setNit(e.target.value)}
                placeholder={esES.SETTINGS.NIT}
              />
            </Form.Item>
          </Descriptions.Item>
        </Descriptions>
      </Card>
    </Form>
  );
}

export default SettingsForm;