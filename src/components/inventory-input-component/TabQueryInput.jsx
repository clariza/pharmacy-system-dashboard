import React, { useContext, useEffect, useState } from 'react'
import { 
  Spin, 
  Card, 
  Divider, 
  AutoComplete, 
  Row, 
  Col, 
  DatePicker, 
  Button, 
  Descriptions } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import RTable from './../common/r-table'
import BuyContext from './../buy-component/buy-products-context'
import dayjs from 'dayjs'

const { RangePicker } = DatePicker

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
  title: 'Item',
  column: 'product',
  sorter: true,
  search: true
}, {
  title: 'Línea',
  column: 'mark',
  sorter: true,
  search: true
}, {
  title: 'Cantidad',
  column: 'quantity',
  sorter: true
}, {
  title: 'Fecha Ingreso',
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
  title: 'Almacen',
  column: 'warehouse',
  sorter: true,
  search: true
}]

const MAX_LENGTH_RESULT = 20

export default function TabQueryInput(props) {
  const { loading, response, onQueryInputs } = useContext(BuyContext)
  const [filterProducts, setFilterProducts] = useState([])
  const [filterMarks, setFilterMarks] = useState([])
  const [filterWarehouses, setFilterWarehouses] = useState([])
  const [product, setProduct] = useState({ id: undefined })
  const [mark, setMark] = useState({ id: undefined })
  const [warehouse, setWarehouse] = useState({ id : undefined})
  const [startDate, setStartDate] = useState(undefined)
  const [endDate, setEndDate] = useState(undefined)
  const [totalCosts, setTotalCosts] = useState(0)
  const [totalRevenues, setTotalRevenues] = useState(0)

  useEffect(() => {
    if (Array.isArray(props.queryInputs) && props.queryInputs.length > 0) {
      let costs = 0
      let revenues = 0

      props.queryInputs.forEach(qi => {
        costs += (qi.buyPrice * qi.quantity)
        revenues += (qi.salePrice * qi.quantity)
      })

      setTotalCosts(costs)
      setTotalRevenues(revenues)
    }
  }, [props.queryInputs])

  function onChangeAutocomplete(val, fieldName) {
    if (val === '' || val === undefined) {
      switch(fieldName) {
        case 'product':
          setProduct({id: undefined })
        break;
        case 'mark':
          setMark({ id: undefined })
        break;
        case 'warehouse':
          setWarehouse({ id: undefined })
        break;
        default:
          break;
      }
    }
  }

  function onSearchProduct(searchText) {
    if ((searchText !== '' && searchText !== undefined)) {
      const result = props.products.filter(product => {
        return product.name.toLowerCase().startsWith(searchText.toLowerCase())
      })

      if (result.length > MAX_LENGTH_RESULT) {
        setFilterProducts(result.slice(0, MAX_LENGTH_RESULT))
      } else {
        setFilterProducts(result)
      }
    } else {
      setFilterProducts([])
    }
  }

  function onSelectProduct(productIdStr) {
    const foundProduct = filterProducts.find(fp => String(fp.id) === productIdStr)
    if (foundProduct) {
      setProduct(foundProduct)
    }
  }

  function onSearchMark(searchText) {
    if ((searchText !== '' && searchText !== undefined)) {
      const result = props.marks.filter(mark => {
        return mark.name.toLowerCase().startsWith(searchText.toLowerCase())
      })

      if (result.length > MAX_LENGTH_RESULT) {
        setFilterMarks(result.slice(0, MAX_LENGTH_RESULT))
      } else {
        setFilterMarks(result)
      }
    } else {
      setFilterMarks([])
    }
  }

  function onSelectMark(markIdStr) {
    const foundMark = filterMarks.find(fp => String(fp.id) === markIdStr)
    if (foundMark) {
      setMark(foundMark)
    }
  }

  function onSearchWarehouse(searchText) {
    if ((searchText !== '' && searchText !== undefined)) {
      const result = props.warehouses.filter(warehouse => {
        return warehouse.name.toLowerCase().startsWith(searchText.toLowerCase())
      })

      if (result.length > MAX_LENGTH_RESULT) {
        setFilterWarehouses(result.slice(0, MAX_LENGTH_RESULT))
      } else {
        setFilterWarehouses(result)
      }
    } else {
      setFilterWarehouses([])
    }
  }

  function onSelectWarehouse(warehouseIdStr) {
    const foundWarehouse = filterWarehouses.find(fp => String(fp.id) === warehouseIdStr)
    if (foundWarehouse) {
      setWarehouse(foundWarehouse)
    }
  }

  function onChangeRange(range) {
    if (Array.isArray(range)) {
      if (range.length > 1 && range[0] && range[1]) {
        setStartDate(range[0].format('YYYY-MM-DD'))
        setEndDate(range[1].format('YYYY-MM-DD'))
      } else {
        setStartDate(undefined)
        setEndDate(undefined)
      }
    } else {
      setStartDate(undefined)
      setEndDate(undefined)
    }
  }

  function clickQueryInputs () {
    onQueryInputs({ 
      startDate, 
      endDate, 
      productId: product.id, 
      warehouseId: warehouse.id, 
      markId: mark.id 
    })
  }

  const optProducts = filterProducts.map(pr => ({
    value: String(pr.id),
    label: pr.name
  }))

  const optMarks = filterMarks.map(m => ({
    value: String(m.id),
    label: m.name
  }))

  const optWarehouses = filterWarehouses.map(wh => ({
    value: String(wh.id),
    label: wh.name
  }))

  return (
    <Spin tip="Cargando..." spinning={loading}>
      <Card title="Consultas Entradas Inventario">
        <Row gutter={[8, 18]}>
          <Col xs={24} sm={24} md={24} lg={7} xl={7}>
            <AutoComplete 
              allowClear={true}
              autoFocus
              onSearch={onSearchProduct}
              onSelect={onSelectProduct}
              onChange={(val) => onChangeAutocomplete(val, 'product')}
              options={optProducts}
              name="productName"
              className="autocomplete-query-inputs" 
              size="large" 
              placeholder="Item"/>
          </Col>
          <Col xs={24} sm={24} md={24} lg={4} xl={4}>
            <AutoComplete
              allowClear={true}
              onSearch={onSearchMark}
              onSelect={onSelectMark}
              onChange={(val) => onChangeAutocomplete(val, 'mark')}
              options={optMarks}
              name="markName"
              className="autocomplete-query-inputs" 
              size="large" 
              placeholder="Línea"/>
          </Col>
          <Col xs={24} sm={24} md={24} lg={4} xl={4}>
            <AutoComplete 
              allowClear={true}
              onSearch={onSearchWarehouse}
              onSelect={onSelectWarehouse}
              onChange={(val) => onChangeAutocomplete(val, 'warehouse')}
              options={optWarehouses}
              name="warehouseName"
              className="autocomplete-query-inputs" 
              size="large" 
              placeholder="Almacen"/>
          </Col>
          <Col xs={24} sm={24} md={24} lg={6} xl={6}>
            <RangePicker onChange={onChangeRange} size="large" />
          </Col>
          <Col xs={24} sm={24} md={24} lg={3} xl={3}>
            <Button 
              size="large" 
              type="primary" 
              icon={<SearchOutlined />} 
              onClick={clickQueryInputs}
            >
              Consultar
            </Button>
          </Col>
        </Row>
        <Row gutter={[8, 18]}>
          <Col span={24}>
            <Descriptions bordered title="Resultados">
              <Descriptions.Item label="Total Gasto">{totalCosts} Bs.</Descriptions.Item>
              <Descriptions.Item label="Total Ganancia">{totalRevenues} Bs.</Descriptions.Item>
            </Descriptions>
          </Col>
        </Row>
      </Card>
      <Divider />
      <RTable
        columns={columns}
        response={response}
        loading={loading}
        datasources={props.queryInputs}>
      </RTable>
    </Spin>
  )
}