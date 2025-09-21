import React, { useState, useEffect } from 'react';
import { Table, Button, Space, Modal, message, Card, Input } from 'antd';
import { 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined, 
  SearchOutlined 
} from '@ant-design/icons';
import FormResource from './resource-form';

const TableResource = ({ 
  resources, 
  response, 
  loading, 
  onFetchAllResources, 
  onSaveResource, 
  onDelete 
}) => {
  const [selectedRows, setSelectedRows] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    onFetchAllResources();
  }, [onFetchAllResources]);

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
      title: '¿Estás seguro de que quieres eliminar este recurso?',
      content: `Esta acción eliminará "${record.name}" permanentemente.`,
      okText: 'Sí, eliminar',
      okType: 'danger',
      cancelText: 'Cancelar',
      onOk() {
        onDelete(record);
        message.success('Recurso eliminado correctamente');
      },
    });
  };

  const handleModalCancel = () => {
    setIsModalVisible(false);
    setEditingRecord(null);
  };

  const handleSave = (values, isNew) => {
    onSaveResource(values, isNew);
    setIsModalVisible(false);
    setEditingRecord(null);
    message.success(isNew ? 'Recurso creado correctamente' : 'Recurso actualizado correctamente');
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      sorter: (a, b) => a.id - b.id,
      width: 80,
    },
    {
      title: 'Nombre',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: 'Título',
      dataIndex: 'title',
      key: 'title',
      sorter: (a, b) => a.title.localeCompare(b.title),
    },
    {
      title: 'Descripción',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: 'Acciones',
      key: 'actions',
      width: 120,
      render: (_, record) => (
        <Space size="small">
          <Button 
            type="link" 
            icon={<EditOutlined />} 
            onClick={() => handleEdit(record)}
          >
            Editar
          </Button>
          <Button 
            type="link" 
            danger 
            icon={<DeleteOutlined />} 
            onClick={() => handleDelete(record)}
          >
            Eliminar
          </Button>
        </Space>
      ),
    },
  ];

  const filteredResources = resources.filter(resource =>
    resource.name.toLowerCase().includes(searchText.toLowerCase()) ||
    resource.title.toLowerCase().includes(searchText.toLowerCase()) ||
    (resource.description && resource.description.toLowerCase().includes(searchText.toLowerCase()))
  );

  return (
    <div className="modern-table-container">
      <Card 
        title="Gestión de Recursos" 
        extra={
          <Button 
            type="primary" 
            icon={<PlusOutlined />} 
            onClick={handleAdd}
          >
            Nuevo Recurso
          </Button>
        }
      >
        <div className="table-controls">
          <Input
            placeholder="Buscar recursos..."
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 300, marginBottom: 16 }}
          />
        </div>

        <Table
          columns={columns}
          dataSource={filteredResources}
          rowKey="id"
          loading={loading}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => 
              `${range[0]}-${range[1]} de ${total} recursos`,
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
          title={editingRecord ? 'Editar Recurso' : 'Nuevo Recurso'}
          open={isModalVisible}
          onCancel={handleModalCancel}
          footer={null}
          width={600}
        >
          <FormResource 
            save={handleSave} 
            defaultData={editingRecord} 
          />
        </Modal>
      </Card>
    </div>
  );
};

export default TableResource;