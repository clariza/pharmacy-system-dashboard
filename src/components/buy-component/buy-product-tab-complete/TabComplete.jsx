import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { Layout, Row, Col, Typography, Table, Tag } from 'antd'
import moment from 'moment'
import BuyProductConfirm from '../buy-products-confirm/BuyProductConfirm'
import { getExpireColor } from './../../common/r-util'
import './tab-complete.css'

const { Content } = Layout

const TabComplete = ({ price, selectedProducts }) => {
  const [totalQuantity, setTotalQuantity] = useState(0)
  const [productListValid, setProductListValid] = useState([])

  // Memoización de las columnas para evitar recreaciones innecesarias
  const columns = useMemo(() => [
    {
      title: 'PRODUCTOS',
      dataIndex: 'name',
      key: 'name',
      width: 160
    },
    {
      title: 'CANTIDAD',
      dataIndex: 'quantity',
      key: 'quantity',
      width: 160,
      render: (text, record) => (
        <Typography.Text mark>[ {record.quantity} ]</Typography.Text>
      )
    },
    {
      title: 'F/EXPIRACION',
      dataIndex: 'expiration',
      key: 'expiration',
      width: 160,
      render: (text, record) => (
        <Tag color={getExpireColor(moment, text)}>
          {text ? moment(new Date(text)).format('MMMM, YYYY').toUpperCase() : 'S/FECHA'}
        </Tag>
      )
    }
  ], [])

  // Función para calcular la cantidad total - optimizada con useCallback
  const updateTotalQuantity = useCallback((productList) => {
    const quantity = productList.reduce((acc, curr) => {
      return acc + (!isNaN(curr.quantity) ? curr.quantity : 0)
    }, 0)
    setTotalQuantity(quantity)
  }, [])

  // Función para actualizar la lista de productos - optimizada con useCallback
  const updateProductList = useCallback(() => {
    const productList = selectedProducts.filter(p => p.name && p.quantity > 0)
    updateTotalQuantity(productList)
    setProductListValid(productList)
  }, [selectedProducts, updateTotalQuantity])

  // Efecto para actualizar cuando cambien los productos seleccionados
  useEffect(() => {
    updateProductList()
  }, [updateProductList])

  // Memoización del footer de la tabla
  const tableFooter = useMemo(() => () => (
    <h3>Cantidad Items: {totalQuantity}</h3>
  ), [totalQuantity])

  // Configuración de la tabla memoizada
  const tableConfig = useMemo(() => ({
    className: "buy-product-list-table",
    dataSource: productListValid,
    rowKey: "key",
    columns,
    size: "small",
    footer: tableFooter,
    pagination: false,
    scroll: { y: 207 }
  }), [productListValid, columns, tableFooter])

  return (
    <Layout>
      <Content className="complete-tab-container">
        <Row gutter={[16, 16]}>
          <Col span={24}>
            <Table {...tableConfig} />
          </Col>
        </Row>
        <Row gutter={[16, 16]}>
          <Col span={24}>
            <div className="confirm-buy-container">
              <BuyProductConfirm price={price} />
            </div>
          </Col>
        </Row>
      </Content>
    </Layout>
  )
}

export default TabComplete