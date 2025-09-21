import React, { useContext } from 'react'
import { Row, Col, Layout, Button, Spin, Form } from 'antd'
import { SaveOutlined } from '@ant-design/icons'
import InventoryToolbar from './InventoryToolbar'
import InventoryProductList from './InventoryProductList'
import BuyContext from './../buy-component/buy-products-context'
import esES from './es_ES.json'

const { Content } = Layout

export default function TabCreateInput(props) {
  const { 
    saveInputInventoryData, 
    inputInventoryData,
    loading
  } = useContext(BuyContext)

  return (
    <Content>
      <Spin size="large" tip="Cargando..." spinning={loading}>
        <Row>
          <Col span={24}>
            <InventoryToolbar warehouses={props.warehouses}/>
          </Col>
        </Row>
        
        <Row gutter={[10, 10]}>
          <Col span={24}>
            <Layout>
              <Content>
                <InventoryProductList 
                  products={props.products} 
                  selectedProducts={inputInventoryData.selectedProducts}
                />
              </Content>
            </Layout>
          </Col>
        </Row>
        
        <Row gutter={[10, 10]}>
          <Col offset={19} span={5}>
            <Form.Item>
              <Button 
                type="primary" 
                size="large" 
                block 
                loading={loading}
                onClick={saveInputInventoryData}
                icon={<SaveOutlined />}
              >
                {esES.INVENTORY_INPUT.SAVE_INVENTORY_INPUT}
              </Button>
            </Form.Item>
          </Col>
        </Row>
      </Spin>
    </Content>
  )
}