import React, { useState, useEffect } from 'react';
import { Table, Button, Space, Modal, message, Card, Input, Tag } from 'antd';
import { 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined, 
  SearchOutlined 
} from '@ant-design/icons';
import FormRole from './role-form';
import esES from './es_ES.json';

const TableRole = ({ 
  roles, 
  response, 
  loading, 
  onFetchAllRoles, 
  onSaveRole, 
  onDelete 
}) => {
  const [selectedRows, setSelectedRows] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    onFetchAllRoles();
  }, [onFetchAllRoles]);

  const handleAdd = () => {
    setEditingRecord(null);
    setIsModalVisible(true);
  };

  const handleEdit = (record) => {
    setEditingRecord(record);
    setIsModalVisible(true);
  };

  const handleDelete = (record) => {
    Modal.confirm({
      title: esES.ROLE.DELETE_CONFIRM_TITLE || '¿Estás seguro?',
      content: esES.ROLE.DELETE_CONFIRM_CONTENT || 'Esta acción no se puede deshacer.',
      okText: esES.ROLE.DELETE_CONFIRM_OK || 'Sí, eliminar',
      okType: 'danger',
      cancelText: esES.ROLE.DELETE_CONFIRM_CANCEL || 'Cancelar',
      onOk() {
        onDelete(record);
        message.success(esES.ROLE.DELETE_SUCCESS || 'Rol eliminado correctamente');
      },
    });
  };

  const handleModalCancel = () => {
    setIsModalVisible(false);
    setEditingRecord(null);
  };

  const handleSave = (values, isNew) => {
    onSaveRole(values, isNew);
    setIsModalVisible(false);
    setEditingRecord(null);
    message.success(
      isNew 
        ? esES.ROLE.SAVE_SUCCESS_NEW || 'Rol creado correctamente' 
        : esES.ROLE.SAVE_SUCCESS_UPDATE || 'Rol actualizado correctamente'
    );
  };

  const columns = [
    {
      title: esES.ROLE.ID,
      dataIndex: 'id',
      key: 'id',
      sorter: (a, b) => a.id - b.id,
      width: 80,
    },
    {
      title: esES.ROLE.NAME,
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
      render: (name) => <Tag color="blue">{name}</Tag>,
    },
    {
      title: esES.ROLE.DESCRIPTION,
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: esES.ROLE.OPERATION,
      key: 'actions',
      width: 150,
      render: (_, record) => (
        <Space size="small">
          <Button 
            type="link" 
            icon={<EditOutlined />} 
            onClick={() => handleEdit(record)}
          >
            {esES.ROLE.EDIT || 'Editar'}
          </Button>
          <Button 
            type="link" 
            danger 
            icon={<DeleteOutlined />} 
            onClick={() => handleDelete(record)}
          >
            {esES.ROLE.DELETE || 'Eliminar'}
          </Button>
        </Space>
      ),
    },
  ];

  const filteredRoles = roles.filter(role =>
    role.name.toLowerCase().includes(searchText.toLowerCase()) ||
    (role.description && role.description.toLowerCase().includes(searchText.toLowerCase()))
  );

  return (
    <div className="modern-table-container">
      <Card 
        title={esES.ROLE.TITLE} 
        extra={
          <Button 
            type="primary" 
            icon={<PlusOutlined />} 
            onClick={handleAdd}
          >
            {esES.ROLE.ADD_NEW || 'Nuevo Rol'}
          </Button>
        }
      >
        <div className="table-controls">
          <Input
            placeholder={esES.ROLE.SEARCH_PLACEHOLDER || 'Buscar roles...'}
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 300, marginBottom: 16 }}
          />
        </div>

        <Table
          columns={columns}
          dataSource={filteredRoles}
          rowKey="id"
          loading={loading}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => 
              `${range[0]}-${range[1]} de ${total} roles`,
          }}
          scroll={{ x: 800 }}
          rowSelection={{
            selectedRowKeys: selectedRows.map(row => row.id),
            onChange: (_, selectedRows) => {
              setSelectedRows(selectedRows);
            },
          }}
        />

        <Modal
          title={editingRecord ? esES.ROLE.EDIT_TITLE : esES.ROLE.ADD_TITLE}
          open={isModalVisible}
          onCancel={handleModalCancel}
          footer={null}
          width={600}
          destroyOnClose
        >
          <FormRole 
            save={handleSave} 
            defaultData={editingRecord} 
          />
        </Modal>
      </Card>
    </div>
  );
};

export default TableRole;