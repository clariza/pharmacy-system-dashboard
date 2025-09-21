import React, { useState, useEffect } from 'react';
import { Form, Input, Button, Descriptions, message, Card, Space } from 'antd';
import { 
  ContactsOutlined, 
  PhoneOutlined, 
  MailOutlined, 
  SolutionOutlined,
  ArrowLeftOutlined
} from '@ant-design/icons';
import esES from '../../assets/i18n/es_ES.json';
import { updateProfile } from '../../actions/profile';
import ProfileModalReset from './profile-modal-reset';
import './profile-form.css';

const FormProfile = () => {
  const [form] = Form.useForm();
  const [isModalResetVisible, setIsModalResetVisible] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Obtener usuario del localStorage de forma segura
    try {
      const userData = localStorage.getItem('user');
      if (userData) {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        
        // Establecer valores iniciales del formulario
        form.setFieldsValue({
          name: parsedUser.name || '',
          document: parsedUser.document || '',
          address: parsedUser.address || '',
          phone: parsedUser.phone || '',
          email: parsedUser.email || ''
        });
      }
    } catch (error) {
      console.error('Error al cargar datos del usuario:', error);
      message.error('Error al cargar los datos del perfil');
    }
  }, [form]);

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      await updateProfile(values);
      message.success(esES.PROFILE.SAVE_SUCCESS);
      
      // Actualizar localStorage con los nuevos datos
      const updatedUser = { ...user, ...values };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
    } catch (error) {
      console.error('Error al actualizar perfil:', error);
      message.error(esES.PROFILE.SAVE_ERROR);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = () => {
    setIsModalResetVisible(true);
  };

  const handleModalClose = () => {
    setIsModalResetVisible(false);
  };

  const handleBack = () => {
    window.history.back();
  };

  if (!user) {
    return <div>Cargando...</div>;
  }

  return (
    <>
      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <Button 
              icon={<ArrowLeftOutlined />} 
              onClick={handleBack}
              style={{ marginRight: 16 }}
            >
              Volver
            </Button>
            <div>
              <h2 style={{ margin: 0 }}>{esES.PROFILE.TITLE}</h2>
              <p style={{ margin: 0, color: '#999' }}>{user.username}</p>
            </div>
          </div>
          <Space>
            <Button key="reset" type="dashed" onClick={handleResetPassword}>
              {esES.PROFILE.RESET}
            </Button>
            <Button key="save" type="primary" onClick={() => form.submit()} loading={loading}>
              {esES.PROFILE.SAVE}
            </Button>
          </Space>
        </div>

        <Form
          form={form}
          onFinish={handleSubmit}
          layout="vertical"
        >
          <Descriptions size="small" column={4}>
            <Descriptions.Item className="label-description-profile" label={esES.PROFILE.FULLNAME}>
              <Form.Item
                name="name"
                rules={[]}
              >
                <Input
                  prefix={<ContactsOutlined />}
                  placeholder={esES.PROFILE.LASTNAME}
                />
              </Form.Item>
            </Descriptions.Item>
            
            <Descriptions.Item className="label-description-profile" label={esES.PROFILE.PHONE}>
              <Form.Item
                name="phone"
                rules={[]}
              >
                <Input
                  prefix={<PhoneOutlined />}
                  placeholder={esES.PROFILE.PHONE}
                />
              </Form.Item>
            </Descriptions.Item>
            
            <Descriptions.Item className="label-description-profile" label={esES.PROFILE.EMAIL}>
              <Form.Item
                name="email"
              >
                <Input
                  prefix={<MailOutlined />}
                  placeholder={esES.PROFILE.EMAIL}
                />
              </Form.Item>
            </Descriptions.Item>
            
            <Descriptions.Item className="label-description-profile" label={esES.PROFILE.ADDRESS}>
              <Form.Item
                name="address"
                rules={[]}
              >
                <Input
                  readOnly={true}
                  prefix={<SolutionOutlined />}
                  placeholder={esES.PROFILE.ADDRESS}
                />
              </Form.Item>
            </Descriptions.Item>
          </Descriptions>
        </Form>
      </Card>
      
      <ProfileModalReset 
        visible={isModalResetVisible} 
        onClose={handleModalClose}
      />
    </>
  );
};

export default FormProfile;