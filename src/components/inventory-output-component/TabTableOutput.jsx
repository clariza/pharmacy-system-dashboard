import { useContext } from 'react';
import { Spin } from 'antd';
import RTableComposed from './../common/r-table-composed';
import FormOutput from './InventoryOutputForm';
import SaleContext from './../sale-component/sale-products-context';

const columns = [
  {
    title: 'Id',
    column: 'id',
    sorter: true,
    isKey: true,
  },
  {
    title: 'Código de Barras',
    column: 'barcode',
    sorter: true,
    search: true
  },
  {
    title: 'Producto',
    column: 'productName',
    sorter: true,
    search: true
  },
  {
    title: 'Cantidad',
    column: 'quantity',
    sorter: true
  },
  {
    title: 'Precio Compra',
    column: 'buyPrice',
    sorter: true
  },
  {
    title: 'Precio Venta',
    column: 'salePrice',
    sorter: true
  },
  {
    title: 'Fecha Registro',
    column: 'created_at',
    sorter: true,
    date: true
  },
  {
    title: 'Expiración',
    column: 'expiration',
    sorter: true,
    date: true
  },
  {
    title: 'Sucursal / Almacen',
    column: 'warehouse',
    sorter: true,
    search: true
  },
  {
    title: 'Operación',
    action: true
  }
];

export default function TabCreateOutput(props) {
  const { loading, response, onDelete } = useContext(SaleContext);

  return (
    <Spin tip="Cargando..." spinning={loading}>
      <RTableComposed
        title="Salidas Inventario"
        form={data => (
          <FormOutput 
            save={props.onSaveOutput} 
            products={props.products || []} 
            warehouses={props.warehouses || []}
            defaultData={data}
          />
        )}
        columns={columns}
        datasources={props.outputs || []}
        response={response}
        loading={loading}
        onDelete={onDelete}
      />
    </Spin>
  );
}