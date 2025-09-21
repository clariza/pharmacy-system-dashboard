import RTable from '../../common/r-table';

const SalesProductTab = (props) => {
  const columns = [
    {
      title: 'ID/VENTA',
      column: 'id',
      sorter: true,
      isKey: true,
    }, 
    {
      title: 'F/VENTA',
      column: 'created_at',
      sorter: true,
      datetime: true
    }, 
    {
      title: 'CLIENTE',
      column: 'clientName',
      sorter: true,
      search: true,
      nullable: true
    }, 
    {
      title: 'USUARIO',
      column: 'userName',
      sorter: true,
      search: true
    }, 
    {
      title: 'ALMACEN',
      column: 'warehouseName',
      sorter: true,
      search: true
    }, 
    {
      title: 'CANTIDAD',
      column: 'quantity'
    }
  ];

  return (
    <RTable
      columns={columns}
      size="small"
      pageSize={5}
      datasources={props.salesProduct}
      scroll={{ y: 250 }}
    />
  );
};

export default SalesProductTab;