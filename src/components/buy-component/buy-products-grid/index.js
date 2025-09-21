import { useState, useContext, useCallback, useMemo } from 'react'
import { Button, Tooltip, Table, Layout } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import BuyContext from '../buy-products-context'
import BuyProductDescriptionModal from './buy-products-description-modal'
import './buy-products-grid.css'
import esEs from '../es_ES.json'

const { Content } = Layout

export default function BuyProductGrid({ products }) {
  const { addProductsSelected } = useContext(BuyContext)
  
  const [visibleProductDesc, setVisibleProductDesc] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState({})

  const handleClickAdd = useCallback((selected) => {
    addProductsSelected({
      ...selected, 
      total: 0, 
      code: '', 
      buyPrice: 0
    })
  }, [addProductsSelected])

  const handleClickProduct = useCallback((product) => {
    setSelectedProduct(product)
    setVisibleProductDesc(true)
  }, [])

  const closeDescriptionModal = useCallback(() => {
    setVisibleProductDesc(false)
    setSelectedProduct({})
  }, [])

  // Memoizar las columnas para evitar re-renders innecesarios
  const columns = useMemo(() => [
    {
      title: esEs.BUY.PRODUCT.ID,
      dataIndex: 'id',
      key: 'id',
      width: '70px'
    },
    {
      title: esEs.BUY.PRODUCT.NAME,
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <button
          type="button"
          onClick={() => handleClickProduct(record)}
          style={{
            background: 'none',
            border: 'none',
            color: '#1890ff',
            cursor: 'pointer',
            textDecoration: 'underline',
            padding: 0,
            font: 'inherit'
          }}
        >
          {text}
        </button>
      )
    },
    {
      title: esEs.BUY.PRODUCT.ACTIVE,
      dataIndex: 'active',
      key: 'active'
    },
    {
      title: esEs.BUY.ADD,
      dataIndex: 'action',
      width: '90px',
      key: 'action',
      render: (text, record) => (
        <Tooltip placement="left" title={esEs.BUY.ADD_TO_BUY}>
          <Button
            size="small"
            type="primary"
            onClick={() => handleClickAdd(record)}
            icon={<PlusOutlined />}
          />
        </Tooltip>
      )
    }
  ], [handleClickProduct, handleClickAdd])

  // Configuración de paginación memoizada
  const paginationConfig = useMemo(() => ({
    pageSize: 5,
    size: "small"
  }), [])

  return (
    <Layout>
      <Content>
        <Table
          columns={columns}
          rowKey="id"
          size="small"
          dataSource={products}
          className="sale-products-table"
          pagination={paginationConfig}
        />
        <BuyProductDescriptionModal
          visible={visibleProductDesc}
          product={selectedProduct}
          onClose={closeDescriptionModal}
        />
      </Content>
    </Layout>
  )
}