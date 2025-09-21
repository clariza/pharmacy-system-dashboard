import React, { useContext } from 'react'
import { Table, Button, Tooltip, InputNumber, Layout, DatePicker } from 'antd'
import { MinusOutlined } from '@ant-design/icons'
import InputSearchByName from './../buy-component/buy-products-search/InputSearchByName'
import InputSearchByCode from './../buy-component/buy-products-search/InputSearchByCode'
import BuyContext from './../buy-component/buy-products-context'
import dayjs from 'dayjs'
import esES from './es_ES.json'

const ButtonGroup = Button.Group
const { Content } = Layout
const DATE_FORMAT = 'DD/MM/YYYY'

export default function InventoryProductList(props) {

  const { 
    addProductSelectedById, 
    clearProductSelectedById,
    updateSelectedProduct, 
    removeSelectedProduct 
  } = useContext(BuyContext)

  function formatDate (text) {
    return text ? dayjs(new Date(text)) : null
  }

  const columns = [{
    title: esES.PRODUCT.CODE,
    dataIndex: 'barcode',
    key: 'barcode',
    width: 260,
    render: (text, record) => (
      <InputSearchByCode
        products={props.products}
        record={record}
        defaultValue={text}
        addProduct={addProductSelectedById}
        clearProduct={clearProductSelectedById}
      />
    )
  }, {
    title: esES.PRODUCT.NAME,
    dataIndex: 'name',
    key: 'name',
    width: 400,
    render: (text, record) => (
      <InputSearchByName
        products={props.products}
        record={record}
        defaultValue={text}
        addProduct={addProductSelectedById}
        clearProduct={clearProductSelectedById}
      />
    )
  }, {
    title: esES.PRODUCT.QUANTITY,
    dataIndex: 'quantity',
    key: 'quantity',
    width: 100,
    render: (text, record) => (
      <InputNumber 
        defaultValue={text}
        value={text}
        size="default" 
        min={0}
        max={100000}
        onChange={(val) => onChangeQuantity(val, record)}
      />
    )
  }, {
    title: esES.PRODUCT.PRICE_SALE,
    dataIndex: 'salePrice',
    key: 'salePrice',
    render: (text, record) => (
      <InputNumber 
        size="default" 
        name="salePrice"
        defaultValue={text}
        value={text}
        style={{ width: 100 }}
        min={0}
        max={1000000}
        onChange={(val) => onChangeSalePrice(val, record)}
      />
    )
  }, {
    title: esES.PRODUCT.EXPIRATION,
    dataIndex: 'expiration',
    key: 'expiration',
    render: (text, record) => (
      <DatePicker 
        format={DATE_FORMAT} 
        name="expiration"
        placeholder=""
        value={formatDate(text)}
        onChange={(value) => onChangeExpiration(value, record)}
      />
    )
  }, {
    title: esES.PRODUCT.REMOVE,
    dataIndex: 'action',
    key: 'action',
    width: 60,
    render: (text, record) => (
      <ButtonGroup>
        <Tooltip placement="right" title="Quitar">
          <Button 
            size="default" 
            onClick={() => onClickMinus(record)}
            danger
            icon={<MinusOutlined />}
          />
        </Tooltip>
      </ButtonGroup>
    )
  }]

  function onChangeSalePrice (value, record) {
    const salePrice = !isNaN(parseFloat(value)) ? parseFloat(value) : 0
    const values = { salePrice }

    updateSelectedProduct(record, values, value)
  }

  function onChangeExpiration (value, record) {
    if (value && dayjs.isDayjs(value)) {
      updateSelectedProduct(record, { expiration: value })
    }
  }

  function onChangeQuantity (val, record) {
    const quantity = !isNaN(parseFloat(val)) ? parseFloat(val) : 0
    const total = quantity * record.buyPrice
    const values = { quantity, total }

    updateSelectedProduct(record, values, quantity)
  }

  function onClickMinus (selected) {
    removeSelectedProduct(selected)
  }

  return (
    <Layout>
      <Content>
        <Table 
          className="inventory-product-list-table"
          dataSource={props.selectedProducts} 
          rowKey="key"
          columns={columns} 
          size="small"
          pagination={false}
          scroll={{ y: 370 }}
        />
      </Content>
    </Layout>
  )
}