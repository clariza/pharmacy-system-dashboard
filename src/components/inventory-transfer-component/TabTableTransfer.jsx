import React from 'react';
import { Spin } from 'antd';
import RTable from './../common/r-table';

const columns = [{
  title: 'Id',
  column: 'id',
  sorter: true,
  isKey: true,
}, {
  title: 'Usuario',
  column: 'user.name',
  sorter: true,
  search: true
}, {
  title: 'Origen',
  column: 'warehouse_source.name',
  sorter: true,
  search: true
}, {
  title: 'Destino',
  column: 'warehouse_destiny.name',
  sorter: true,
  search: true
}, {
  title: 'Fecha Registro',
  column: 'created_at',
  sorter: true,
  date: true
}, {
  title: 'Operación',
  action: true
}];

export default function TabTableTransfer(props) {
  const onDelete = () => {
    console.log('DELETE TRANSFER');
  };

  const productsTable = (row) => {
    const productColumns = [{
      title: 'Id',
      column: 'id',
      sorter: true,
      isKey: true,
    }, {
      title: 'Código de Barras',
      column: 'detail.product.barcode',
      sorter: true
    }, {
      title: 'Producto',
      column: 'detail.product.name',
      sorter: true
    }, {
      title: 'Expiración',
      column: 'detail.expiration',
      sorter: true,
      date: true
    }, {
      title: 'Cantidad',
      column: 'quantity',
      sorter: true
    }];

    return <RTable columns={productColumns} data={row.products} pagination={false} nested />;
  };

  return (
    <Spin tip="Cargando..." spinning={props.loading}>
      <RTable
        title="Listado Transferencias"
        columns={columns}
        data={props.transfers}
        response={props.response}
        loading={props.loading}
        expandedRowRender={productsTable}
        onDelete={onDelete}
      />
    </Spin>
  );
}