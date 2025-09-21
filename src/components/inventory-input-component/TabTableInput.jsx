import React, { use, useMemo, Suspense } from 'react'
import { Spin } from 'antd'
import RTableComposed from './../common/r-table-composed'
import FormInput from './InventoryInputForm'
import BuyContext from './../buy-component/buy-products-context'

const columns = [{
  title: 'Id',
  column: 'id',
  sorter: true,
  isKey: true,
}, {
  title: 'Código de Barras',
  column: 'barcode',
  sorter: true,
  search: true
}, {
  title: 'Producto',
  column: 'productName',
  sorter: true,
  search: true
}, {
  title: 'Cantidad',
  column: 'quantity',
  sorter: true
}, {
  title: 'Fecha Registro',
  column: 'created_at',
  sorter: true,
  date: true
}, {
  title: 'Expiración',
  column: 'expiration',
  sorter: true,
  date: true
}, {
  title: 'Precio Compra',
  column: 'buyPrice',
  sorter: true
}, {
  title: 'Precio Venta',
  column: 'salePrice',
  sorter: true
}, {
  title: 'Sucursal / Almacen',
  column: 'warehouse',
  sorter: true,
  search: true
}, {
  title: 'Operación',
  action: true
}]

// Componente de fallback mejorado
const LoadingFallback = () => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    minHeight: '200px' 
  }}>
    <Spin size="large" tip="Cargando inventario..." />
  </div>
)

export default function TabCreateInput(props) {
  // Usar el nuevo hook 'use' en lugar de useContext
  const { loading, response, onDelete } = use(BuyContext)
  
  // Memoizar el formulario para mejor rendimiento
  const memoizedForm = useMemo(() => 
    (data) => (
      <FormInput 
        save={props.onSaveInput}
        products={props.products}
        warehouses={props.warehouses}
        defaultData={data}
      />
    ), 
    [props.onSaveInput, props.products, props.warehouses]
  )

  // Memoizar las props de la tabla
  const tableProps = useMemo(() => ({
    title: "Entradas Inventario",
    columns,
    form: memoizedForm,
    response,
    loading,
    datasources: props.inputs,
    onDelete
  }), [memoizedForm, response, loading, props.inputs, onDelete])

  return (
    <Suspense fallback={<LoadingFallback />}>
      <Spin tip="Cargando..." spinning={loading}>
        <RTableComposed {...tableProps} />
      </Spin>
    </Suspense>
  )
}