import React, { memo } from 'react'
import { Layout, Row, Col } from 'antd'
import BuyToolbar from '../buy-toolbar-component/BuyToolbar'
import BuyProductList from '../buy-products-list/BuyProductList'

const { Content } = Layout

const TabProducts = memo(({ products, selectedProducts }) => {
  return (
    <Content>
      <Row>
        <Col span={24}>
          <BuyToolbar selectedProducts={selectedProducts} />
        </Col>
      </Row>
      <Row>
        <Col span={24}>
          <Layout>
            <Content>
              <BuyProductList 
                products={products} 
                selectedProducts={selectedProducts}
              />
            </Content>
          </Layout>
        </Col>
      </Row>
    </Content>
  )
})

TabProducts.displayName = 'TabProducts'

export default TabProducts