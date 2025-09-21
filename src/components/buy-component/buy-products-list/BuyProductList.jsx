import { useContext, useCallback, useMemo } from 'react'
import { Table, Button, Tooltip, InputNumber, Layout, DatePicker } from 'antd'
import { MinusOutlined } from '@ant-design/icons'
import InputSearchByName from '../buy-products-search/InputSearchByName'
import InputSearchByCode from '../buy-products-search/InputSearchByCode'
import BuyContext from '../buy-products-context'
import dayjs from 'dayjs'
import './buy-products-list.css'
import esES from '../es_ES.json'

const { Content } = Layout
const DATE_FORMAT = 'DD/MM/YYYY'

export default function BuyProductList({ products, selectedProducts }) {
  const { 
    updateSelectedProduct, 
    removeSelectedProduct 
  } = useContext(BuyContext)

  // Función para formatear fechas usando dayjs (reemplazo moderno de moment)
  const formatDate = useCallback((text) => {
    return text ? dayjs(new Date(text)) : null
  }, [])

  // Handlers optimizados con useCallback
  const handleChangeBuyPrice = useCallback((value, record) => {
    const buyPrice = !isNaN(parseFloat(value)) ? parseFloat(value) : 0
    const total = buyPrice * (record.quantity || 0)
    const values = { buyPrice, total }

    updateSelectedProduct(record, values, value)
  }, [updateSelectedProduct])

  const handleChangeSalePrice = useCallback((value, record) => {
    const salePrice = !isNaN(parseFloat(value)) ? parseFloat(value) : 0
    const values = { salePrice }

    updateSelectedProduct(record, values, value)
  }, [updateSelectedProduct])

  const handleChangeExpiration = useCallback((value, record) => {
    if (value && dayjs.isDayjs(value)) {
      updateSelectedProduct(record, { expiration: value })
    }
  }, [updateSelectedProduct])

  const handleChangeQuantity = useCallback((val, record) => {
    const quantity = !isNaN(parseFloat(val)) ? parseFloat(val) : 0
    const total = quantity * (record.buyPrice || 0)
    const values = { quantity, total }

    updateSelectedProduct(record, values, quantity)
  }, [updateSelectedProduct])

  const handleClickRemove = useCallback((selected) => {
    removeSelectedProduct(selected)
  }, [removeSelectedProduct])

  // Columnas memoizadas para evitar re-renders innecesarios
  const columns = useMemo(() => [
    {
      title: esES.BUY.PRODUCT.CODE,
      dataIndex: 'barcode',
      key: 'barcode',
      width: 160,
      render: (text, record) => (
        <InputSearchByCode
          products={products}
          record={record}
          defaultValue={text}
        />
      )
    },
    {
      title: esES.BUY.PRODUCT.NAME,
      dataIndex: 'name',
      key: 'name',
      width: 400,
      render: (text, record) => (
        <InputSearchByName
          products={products}
          record={record}
          defaultValue={text}
        />
      )
    },
    {
      title: esES.BUY.PRODUCT.QUANTITY,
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
          onChange={(val) => handleChangeQuantity(val, record)}
        />
      )
    },
    {
      title: esES.BUY.PRODUCT.PRICE_BUY,
      dataIndex: 'buyPrice',
      key: 'buyPrice',
      width: 120,
      render: (text, record) => (
        <InputNumber 
          size="default" 
          name="buyPrice"
          defaultValue={text}
          value={text}
          min={0}
          max={1000000}
          onChange={(val) => handleChangeBuyPrice(val, record)}
          formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
          parser={(value) => value?.replace(/\$\s?|(,*)/g, '')}
        />
      )
    },
    {
      title: esES.BUY.PRODUCT.PRICE_SALE,
      dataIndex: 'salePrice',
      key: 'salePrice',
      width: 120,
      render: (text, record) => (
        <InputNumber 
          size="default" 
          name="salePrice"
          defaultValue={text}
          value={text}
          min={0}
          max={1000000}
          onChange={(val) => handleChangeSalePrice(val, record)}
          formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
          parser={(value) => value?.replace(/\$\s?|(,*)/g, '')}
        />
      )
    },
    {
      title: esES.BUY.PRODUCT.EXPIRATION,
      dataIndex: 'expiration',
      key: 'expiration',
      width: 120,
      render: (text, record) => (
        <DatePicker 
          format={DATE_FORMAT} 
          name="expiration"
          placeholder="Seleccionar fecha"
          value={formatDate(text)}
          onChange={(value) => handleChangeExpiration(value, record)}
          size="default"
        />
      )
    },
    {
      title: esES.BUY.PRODUCT.TOTAL,
      dataIndex: 'total',
      key: 'total',
      width: 100,
      render: (value) => (
        <Button 
          block 
          type="dashed"
          style={{ fontWeight: 'bold' }}
        >
          {typeof value === 'number' 
            ? value.toLocaleString('es-BO', { 
                minimumFractionDigits: 2, 
                maximumFractionDigits: 2 
              }) 
            : value || '0.00'
          }
        </Button>
      )
    },
    {
      title: esES.BUY.PRODUCT.REMOVE,
      dataIndex: 'action',
      key: 'action',
      width: 60,
      render: (text, record) => (
        <Tooltip placement="right" title="Quitar producto">
          <Button 
            size="default" 
            onClick={() => handleClickRemove(record)}
            type="primary"
            danger
            icon={<MinusOutlined />}
          />
        </Tooltip>
      )
    }
  ], [
    products, 
    handleChangeQuantity, 
    handleChangeBuyPrice, 
    handleChangeSalePrice, 
    handleChangeExpiration, 
    handleClickRemove,
    formatDate
  ])

  // Configuración de scroll memoizada
  const scrollConfig = useMemo(() => ({ y: 370 }), [])

  return (
    <Layout>
      <Content>
        <Table 
          className="buy-product-list-table"
          dataSource={selectedProducts} 
          columns={columns} 
          size="small"
          pagination={false}
          scroll={scrollConfig}
          rowKey="id"
        />
      </Content>
    </Layout>
  )
}