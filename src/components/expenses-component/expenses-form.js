import { useState, useEffect } from 'react';
import { Form, Input, InputNumber, Button, Select } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import esES from '../../assets/i18n/es_ES.json';

const { Option, OptGroup } = Select;
const { TextArea } = Input;

const USER = JSON.parse(localStorage.getItem('user'));

const FormExpenses = (props) => {
  const [form] = Form.useForm();
  const [isNew, setIsNew] = useState(!(props.defaultData !== undefined));
  const [formData, setFormData] = useState({
    id: '',
    userCode: undefined,
    idBranch: undefined,
    reason: undefined,
    amount: undefined,
    peopleAssigned: undefined,
    details: undefined
  });

  useEffect(() => {
    if (props.defaultData) {
      setFormData(props.defaultData);
      form.setFieldsValue({
        reason: props.defaultData.reason ? props.defaultData.reason.name : undefined,
        amount: props.defaultData.amount,
        details: props.defaultData.details,
        peopleAssigned: props.defaultData.peopleAssigned
      });
    } else {
      form.resetFields();
    }
    setIsNew(!(props.defaultData !== undefined));
  }, [props.defaultData, form]);

  const handleSubmit = (values) => {
    const save = props.save;
    
    if (save && typeof save === 'function') {
      const formValues = {
        ...formData,
        ...values,
        userCode: USER.code,
        idBranch: USER.idBranch,
        type: 'egreso'
      };
      
      // Si reason es un string (JSON stringified), parsearlo
      if (typeof formValues.reason === 'string') {
        formValues.reason = JSON.parse(formValues.reason);
      }
      
      save(formValues, isNew);
      
      if (isNew) {
        handleReset();
      }
    }
  };

  const handleReset = () => {
    form.resetFields();
    setFormData({
      id: '',
      userCode: undefined,
      idBranch: undefined,
      reason: undefined,
      amount: undefined,
      peopleAssigned: undefined,
      details: undefined
    });
  };

  const handleReasonChange = (value) => {
    setFormData(prev => ({
      ...prev,
      reason: value,
      userCode: USER.code,
      idBranch: USER.idBranch
    }));
  };

  const handleAmountChange = (value) => {
    setFormData(prev => ({
      ...prev,
      amount: value,
      userCode: USER.code,
      idBranch: USER.idBranch
    }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
      userCode: USER.code,
      idBranch: USER.idBranch
    }));
  };

  const reasonGroup = props.reasons && (
    <OptGroup label={esES.EXPENSES.REASON}>
      {props.reasons.map(reason =>
        <Option key={reason.id} value={JSON.stringify(reason)}>
          {reason.name}
        </Option>
      )}
    </OptGroup>
  );

  return (
    <Form
      form={form}
      onFinish={handleSubmit}
      layout="vertical"
      initialValues={{
        reason: formData.reason ? formData.reason.name : undefined,
        amount: formData.amount,
        details: formData.details,
        peopleAssigned: formData.peopleAssigned
      }}
    >
      <Form.Item
        name="reason"
        label={esES.EXPENSES.REASON}
        rules={[{ required: true, message: esES.EXPENSES.MESSAGE_EMPTY_REASON }]}
      >
        <Select
          showSearch
          allowClear={true}
          optionFilterProp="children"
          placeholder={esES.EXPENSES.REASON}
          onChange={handleReasonChange}
          filterOption={(input, option) =>
            option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
          }
        >
          {reasonGroup}
        </Select>
      </Form.Item>
      
      <Form.Item
        name="amount"
        label={esES.EXPENSES.AMOUNT}
        rules={[{ required: true, message: esES.EXPENSES.MESSAGE_EMPTY_AMOUNT }]}
      >
        <InputNumber
          style={{ width: '100%' }}
          placeholder={esES.EXPENSES.AMOUNT}
          onChange={handleAmountChange}
        />
      </Form.Item>
      
      <Form.Item
        name="details"
        label={esES.EXPENSES.DETAILS}
        rules={[{ required: true, message: esES.EXPENSES.MESSAGE_EMPTY_DETAILS }]}
      >
        <TextArea
          rows={2}
          onChange={handleInputChange}
          placeholder={esES.EXPENSES.DETAILS}
        />
      </Form.Item>
      
      <Form.Item
        name="peopleAssigned"
        label={esES.EXPENSES.PEOPLE_ASSIGNED}
        rules={[{ required: true, message: esES.EXPENSES.MESSAGE_EMPTY_PEOPLE_ASSIGNED }]}
      >
        <Input
          prefix={<UserOutlined />}
          onChange={handleInputChange}
          placeholder={esES.EXPENSES.PEOPLE_ASSIGNED}
        />
      </Form.Item>
      
      <Form.Item>
        <Button type="primary" htmlType="submit" block>
          {esES.EXPENSES.SAVE}
        </Button>
      </Form.Item>
    </Form>
  );
};

export default FormExpenses;