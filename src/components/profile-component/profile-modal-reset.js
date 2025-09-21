import React, { useState, useEffect } from 'react';
import { Form, Input, Modal, message } from 'antd';
import { LockOutlined } from '@ant-design/icons';
import esES from '../../assets/i18n/es_ES.json';

const FormProfileModalReset = ({ visible, handlerProfileModalReset }) => {
  const [form] = Form.useForm();
  const [confirmDirty, setConfirmDirty] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);

  useEffect(() => {
    setIsModalVisible(visible);
  }, [visible]);

  const onOkProfileModalReset = async () => {
    try {
      const values = await form.validateFields();
      console.log('Received values of form: ', values);
      
      // Aquí iría la lógica para cambiar la contraseña
      // await changePassword(values);
      
      message.success(esES.PROFILE.MODAL.SUCCESS_MESSAGE);
      handleCloseModal();
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  const onCancelProfileModalReset = () => {
    handleCloseModal();
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
    handlerProfileModalReset(false);
    form.resetFields();
    setConfirmDirty(false);
  };

  const handleConfirmBlur = (e) => {
    const { value } = e.target;
    setConfirmDirty(confirmDirty || !!value);
  };

  const compareToFirstPassword = (_, value) => {
    if (value && value !== form.getFieldValue('password')) {
      return Promise.reject(new Error(esES.PROFILE.MODAL.INCONSISTENT));
    }
    return Promise.resolve();
  };

  const validateToNextPassword = (_, value) => {
    if (value && confirmDirty) {
      form.validateFields(['confirm']);
    }
    return Promise.resolve();
  };

  return (
    <Modal
      title={esES.PROFILE.MODAL.TITLE}
      open={isModalVisible}
      onOk={onOkProfileModalReset}
      onCancel={onCancelProfileModalReset}
      okText={esES.PROFILE.MODAL.UPDATE}
      cancelText={esES.PROFILE.MODAL.CANCEL}
      destroyOnClose={true}
    >
      <Form
        form={form}
        layout="vertical"
        className="login-form"
      >
        <Form.Item
          name="oldPassword"
          label={esES.PROFILE.MODAL.OLD_PASSWORD}
          rules={[
            { required: true, message: esES.PROFILE.MODAL.OLD_PASSWORD_REQUIRED }
          ]}
        >
          <Input.Password
            prefix={<LockOutlined style={{ color: 'rgba(0,0,0,.25)' }} />}
            placeholder={esES.PROFILE.MODAL.OLD_PASSWORD}
          />
        </Form.Item>
        
        <Form.Item
          name="password"
          label={esES.PROFILE.MODAL.NEW_PASSWORD}
          rules={[
            { required: true, message: esES.PROFILE.MODAL.NEW_PASSWORD_REQUIRED },
            { validator: validateToNextPassword }
          ]}
          hasFeedback
        >
          <Input.Password
            prefix={<LockOutlined style={{ color: 'rgba(0,0,0,.25)' }} />}
            placeholder={esES.PROFILE.MODAL.NEW_PASSWORD}
            onBlur={handleConfirmBlur}
          />
        </Form.Item>
        
        <Form.Item
          name="confirm"
          label={esES.PROFILE.MODAL.RE_NEW_PASSWORD}
          dependencies={['password']}
          rules={[
            { required: true, message: esES.PROFILE.MODAL.RE_NEW_PASSWORD_REQUIRED },
            { validator: compareToFirstPassword }
          ]}
          hasFeedback
        >
          <Input.Password
            prefix={<LockOutlined style={{ color: 'rgba(0,0,0,.25)' }} />}
            placeholder={esES.PROFILE.MODAL.RE_NEW_PASSWORD}
            onBlur={handleConfirmBlur}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default FormProfileModalReset;