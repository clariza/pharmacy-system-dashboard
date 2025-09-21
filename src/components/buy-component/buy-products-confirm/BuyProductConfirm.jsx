import { Button, message, Layout, Col, Row } from 'antd'
import { DollarOutlined } from '@ant-design/icons'
import { useEffect, useContext, useCallback } from 'react'
import BuyProductDiscount from '../buy-products-discount/BuyProductDiscount'
import { displayResponseMessage } from '../../common/r-util'
import BuyContext from '../buy-products-context'
import esES from '../es_ES.json'
import './buy-products-confirm.css'

const { Content } = Layout

export default function BuyProductConfirm(props) {
  const { saveBuy } = useContext(BuyContext)

  useEffect(() => {
    if (props.response?.status) {
      displayResponseMessage(props.response, message)
    }
  }, [props.response])

  const handleSaveBuy = useCallback(() => {
    saveBuy()
  }, [saveBuy])

  return (
    <Layout>
      <Content style={{ backgroundColor: '#fff' }}>
        <Row gutter={[10, 10]}>
          <Col span={24}>
            <BuyProductDiscount price={props.price} />
          </Col>
        </Row>
        <Row gutter={[10, 10]}>
          <Col offset={20}>
            <Button 
              type="danger" 
              size="large" 
              onClick={handleSaveBuy}
              icon={<DollarOutlined />}
            >
              {esES.BUY.MAKE_BUY}
            </Button>
          </Col>
        </Row>
      </Content>
    </Layout>
  )
}