import { useEffect } from 'react';
import RTable from './../../common/r-table';
import { Card, Spin } from 'antd';

const saleColumns = [{
  title: 'Id',
  column: 'id',
  sorter: true,
  isKey: true,
}, {
  title: 'Cliente',
  column: 'client.name',
  sorter: true,
  search: true,
  nullable: true
}, {
  title: 'Usuario',
  column: 'user.name',
  sorter: true,
  search: true
}, {
  title: 'Almacen',
  column: 'warehouse.name',
  sorter: true,
  search: true
}, {
  title: 'Precio inicial',
  column: 'total_price',
  sorter: true
}, {
  title: 'Descuento Bs.',
  column: 'discount_cash',
  sorter: true
}, {
  title: 'Precio final',
  column: 'final_price',
  sorter: true
}, {
  title: 'Fecha venta',
  column: 'created_at',
  sorter: true,
  date: true
}, {
  title: 'Tipo de pago',
  column: 'type_pay',
  sorter: true,
  custom: true
}];

export default function SaleTable({ onFecthAllSales, loading, response, sales }) {
  useEffect(() => {
    onFecthAllSales();
  }, []);

  function customCellPayType(record) {
    const text = record.type_pay;
    switch(text) {
      case 'cash':
        return 'Efectivo';
      case 'credit':
        return 'Credito';
      case 'qr':
        return 'QR';
      default:
        return '';
    }
  }

  function productsTable(row) {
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
    }, {
      title: 'Precio Venta',
      column: 'price',
      sorter: true
    }];

    return <RTable columns={productColumns} datasources={row.products} pagination={false} nested />;
  }

  return (
    <Card title="Listado Ventas">
      <Spin tip="Cargando..." spinning={loading}>
        <RTable
          columns={saleColumns}
          custom={customCellPayType}
          response={response}
          loading={loading}
          pageSize={10}
          datasources={sales}
          expandedRowRender={(row) => productsTable(row)}
        />
      </Spin>
    </Card>
  );
}