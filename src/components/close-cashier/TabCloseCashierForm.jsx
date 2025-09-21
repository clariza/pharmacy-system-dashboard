import React, { useState, useEffect } from 'react'
import RTable from './../common/r-table'
import { 
  Spin, 
  Card, 
  Select, 
  Row, 
  Col, 
  Button, 
  Descriptions,
  notification 
} from 'antd'
import { 
  ContainerOutlined, 
  LockOutlined 
} from '@ant-design/icons';
import { displayNotificationMessage } from './../common/r-util'
import './CloseCashier.css'

const { Option } = Select

const columns = [{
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
  sorter: true,
  search: true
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
  datetime: true
}, {
  title: 'Tipo de pago',
  column: 'type_pay',
  sorter: true,
  custom: true
}]

export default function CloseCashier(props) {
  const [user, setUser] = useState(null);
  const [warehouseId, setWarehouseId] = useState(undefined)
  const [totalRevenues, setTotalRevenues] = useState(0)
  const [isCloseDisabled, setIsCloseDisabled] = useState(true)
  const [isGenerateDisabled, setIsGenerateDisabled] = useState(true)

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    setUser(userData);
  }, []);

  useEffect(() => {
    if (Array.isArray(props.salesByWarehouse) && props.salesByWarehouse.length > 0) {
      const revenues = props.salesByWarehouse.reduce((acc, current) => acc + current.final_price, 0 )

      setTotalRevenues(revenues)
      setIsCloseDisabled(!warehouseId)
    }
  }, [props.salesByWarehouse, warehouseId])

  useEffect(() => {
    if (props.response && props.response.message 
      && props.response.message.includes('caja')) {
      displayNotificationMessage(props.response, notification)
      
      if (props.response.status === 201) {
        clickQueryOutputs()
        setIsCloseDisabled(true)
      }
    }
  }, [props.response])

  function onChangeWarehouse(val) {
    if (val !== '' && val !== undefined) {
      setWarehouseId(val)
      setIsGenerateDisabled(false)
    } else {
      setIsGenerateDisabled(true)
      setIsCloseDisabled(true)
    }
  }

  const optWarehouses =  props.warehouses && props.warehouses.map(wh => (
    <Option key={String(wh.id)} value={String(wh.id)}>
      {wh.name}
    </Option>
  ))

  function clickQueryOutputs () {
    if (props.onFetchAllSalesByWarehouse && typeof(props.onFetchAllSalesByWarehouse) === 'function') {
      props.onFetchAllSalesByWarehouse(warehouseId)
    }
  }

  function clickCloseCashier() {
    if (props.onCloseCashier && typeof(props.onCloseCashier) === 'function' && user) {
      props.onCloseCashier({
        warehouseId, 
        userId: user.id,
        amount: totalRevenues
      })
    }
  }

  function customCellPayType (record) {
    const text = record.type_pay
    switch(text) {
      case 'cash':
        return 'Efectivo'
      case 'credit':
        return 'Credito'
      case 'qr':
        return 'QR'
      default:
        return ''
    }
  }

  return (
    <Spin tip="Cargando..." spinning={props.loading}>
      <Card title="Cierre de Caja">
        <Row gutter={[8, 18]}>
          <Col xs={24} sm={24} md={24} lg={4} xl={4}>
            <Select
              autoFocus
              showSearch
              size="large" 
              className="select-warehouse"
              allowClear={true}
              placeholder="Almacen"
              optionFilterProp="children"
              onChange={onChangeWarehouse}
            >
              {optWarehouses}
            </Select>
          </Col>
          <Col xs={24} sm={24} md={24} lg={3} xl={3}>
            <Button 
              disabled={isGenerateDisabled} 
              size="large" 
              type="primary" 
              icon={<ContainerOutlined />} 
              block 
              onClick={clickQueryOutputs}
            >Generar</Button>
          </Col>
        </Row>
        <Row gutter={[8, 18]}>
          <Col>
            <RTable
              columns={columns}
              custom={customCellPayType}
              response={props.response}
              loading={props.loading}
              pageSize={5}
              datasources={props.salesByWarehouse}
            />
          </Col>
        </Row>
        <Row gutter={[8, 18]}>
          <Col span={24}>
            <Descriptions bordered title="Ventas antes de Cierre de Caja" layout="vertical">
              <Descriptions.Item label="TOTAL">{totalRevenues} Bs.</Descriptions.Item>
              <Descriptions.Item label="">
                <Button 
                  disabled={isCloseDisabled} 
                  size="large" 
                  type="danger" 
                  icon={<LockOutlined />} 
                  block 
                  loading={props.loading}
                  onClick={clickCloseCashier}
                >
                  Cerrar Caja
                </Button>
              </Descriptions.Item>
            </Descriptions>
          </Col>
        </Row>
      </Card>
    </Spin>
  )
}