import { Table, Card, Tag, Space } from 'antd';
import { 
  SwapOutlined, 
  UserOutlined, 
  ShopOutlined, 
  CalendarOutlined,
  ExportOutlined,
  ImportOutlined
} from '@ant-design/icons';

const TransfersProductTab = ({ transfersProduct }) => {
  const columns = [
    {
      title: (
        <Space>
          <SwapOutlined />
          Id/Trans.
        </Space>
      ),
      dataIndex: 'id',
      key: 'id',
      sorter: (a, b) => a.id - b.id,
      render: (id) => <Tag color="blue">#{id}</Tag>,
    },
    {
      title: (
        <Space>
          <CalendarOutlined />
          F/Trans.
        </Space>
      ),
      dataIndex: 'created_at',
      key: 'created_at',
      sorter: (a, b) => new Date(a.created_at) - new Date(b.created_at),
      render: (date) => new Date(date).toLocaleDateString(),
    },
    {
      title: (
        <Space>
          <UserOutlined />
          Usuario
        </Space>
      ),
      dataIndex: 'userName',
      key: 'userName',
      sorter: (a, b) => a.userName.localeCompare(b.userName),
    },
    {
      title: (
        <Space>
          <ExportOutlined />
          Origen
        </Space>
      ),
      dataIndex: 'warehouseSourceName',
      key: 'warehouseSourceName',
      sorter: (a, b) => a.warehouseSourceName.localeCompare(b.warehouseSourceName),
    },
    {
      title: (
        <Space>
          <ImportOutlined />
          Destino
        </Space>
      ),
      dataIndex: 'warehouseDestinyName',
      key: 'warehouseDestinyName',
      sorter: (a, b) => a.warehouseDestinyName.localeCompare(b.warehouseDestinyName),
    },
    {
      title: 'Cantidad',
      dataIndex: 'quantity',
      key: 'quantity',
      render: (quantity) => <span style={{ fontWeight: 'bold' }}>{quantity} unidades</span>,
    }
  ];

  return (
    <Card 
      title="Historial de Transferencias del Producto" 
      bordered={false}
      className="transfers-tab-card"
    >
      <Table
        columns={columns}
        dataSource={transfersProduct}
        rowKey="id"
        size="small"
        pagination={{
          pageSize: 5,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) => 
            `${range[0]}-${range[1]} de ${total} transferencias`,
        }}
        scroll={{ y: 300 }}
        locale={{
          emptyText: 'No hay registros de transferencias para este producto'
        }}
      />
    </Card>
  );
};

export default TransfersProductTab;