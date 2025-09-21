import { useEffect, useState, useContext, useMemo, useCallback } from 'react'
import { 
  Layout, AutoComplete, Input, 
  Row, Col, Radio, Select, Divider 
} from 'antd'
import BuyContext from '../buy-products-context'
import './buy-products-detail-form.css'
import esES from '../es_ES.json'

const { Content } = Layout
const { Option } = AutoComplete
const { TextArea } = Input

const MAX_LENGTH_RESULT = 50

export default function BuyProductDetailForm({ providers, warehouses }) {
  const { buyData, updateBuyData } = useContext(BuyContext)
  
  const [formattedProviders, setFormattedProviders] = useState([])
  const [foundProviders, setFoundProviders] = useState([])

  // Memoizar la formatación de proveedores
  const formatProviders = useCallback(() => {
    if (providers?.length > 0) {
      const result = providers.map(provider => ({
        id: String(provider.id), 
        name: String(provider.name),
        nit: String(provider.nit)
      }))
      setFormattedProviders(result)
    }
  }, [providers])

  useEffect(() => {
    formatProviders()
  }, [formatProviders])

  // Función de búsqueda optimizada con useCallback
  const handleSearchProvider = useCallback((searchText, searchByNit = false) => {
    if (!searchText) {
      setFoundProviders([])
      return
    }

    const result = formattedProviders.filter(provider => {
      if (searchByNit) {
        const providerNit = String(provider.nit)
        return providerNit.startsWith(String(searchText))
      } else {
        const providerName = String(provider.name)
        return providerName.toLowerCase().startsWith(searchText.toLowerCase())
      }
    })

    const limitedResult = result.length > MAX_LENGTH_RESULT 
      ? result.slice(0, MAX_LENGTH_RESULT) 
      : result

    setFoundProviders(limitedResult)
  }, [formattedProviders])

  const handleSelectProvider = useCallback((providerIdStr) => {
    const foundProvider = formattedProviders.find(c => c.id === providerIdStr)
    if (foundProvider) {
      setFoundProviders([])
      updateBuyData({ 
        provider: {
          id: String(foundProvider.id),
          name: foundProvider.name,
          nit: String(foundProvider.nit)
        } 
      })
    }
  }, [formattedProviders, updateBuyData])

  const handleChangeProvider = useCallback((value, element, isChangeNit = false) => {
    if (!value) {
      updateBuyData({ 
        provider: {
          id: undefined,
          name: undefined,
          nit: undefined,
        } 
      })
      setFoundProviders([])
      return
    }

    const upperValue = value.toUpperCase()
    const isNumeric = /^\d+$/.test(upperValue)
    
    if (isChangeNit) {
      const updatedValue = isNumeric ? upperValue : buyData.provider?.nit
      updateBuyData({ 
        provider: { ...buyData.provider, nit: updatedValue } 
      })
    } else {
      const updatedValue = !isNumeric ? upperValue : buyData.provider?.name
      updateBuyData({ 
        provider: { ...buyData.provider, name: updatedValue } 
      })
    }
  }, [buyData.provider, updateBuyData])

  // Handlers optimizados
  const handleTypeBuyChange = useCallback((evt) => {
    updateBuyData({ typeBuy: evt.target.value })
  }, [updateBuyData])

  const handleBillNumberChange = useCallback((evt) => {
    updateBuyData({ billNumber: evt.target.value })
  }, [updateBuyData])

  const handleWarehouseChange = useCallback((val) => {
    updateBuyData({ warehouseId: val })
  }, [updateBuyData])

  const handleDescriptionChange = useCallback((evt) => {
    updateBuyData({ description: evt.target.value })
  }, [updateBuyData])

  const handleBillNumberInput = useCallback((e) => {
    e.target.value = e.target.value.toUpperCase()
  }, [])

  // Memoizar las opciones para evitar re-renders innecesarios
  const providerOptions = useMemo(() => 
    foundProviders.map(pr => (
      <Option key={pr.id} value={pr.id}>
        {pr.name} <em>NIT: {pr.nit}</em>
      </Option>
    ))
  , [foundProviders])

  const warehouseOptions = useMemo(() => 
    warehouses?.map(wh => (
      <Option key={wh.id} value={wh.id}>
        {wh.name}
      </Option>
    )) || []
  , [warehouses])

  return (
    <Layout>
      <Content className="detail-form">
        <Row>
          <Divider orientation="left">{esES.BUY.TYPE_BUY}</Divider>
        </Row>
        
        <Row gutter={[16, 16]}>
          <Col>
            <Radio.Group 
              onChange={handleTypeBuyChange} 
              value={buyData.typeBuy}
            >
              <Radio value="effective">
                <span className="radio-field-detail-form">
                  {esES.BUY.TYPES.EFFECTIVE}
                </span>
              </Radio>
              <Radio value="credit">
                <span className="radio-field-detail-form">
                  {esES.BUY.TYPES.CREDIT}
                </span>
              </Radio>
              <Radio value="devolution">
                <span className="radio-field-detail-form">
                  {esES.BUY.TYPES.DEVOLUTION}
                </span>
              </Radio>
            </Radio.Group>
          </Col>
        </Row>

        <Row>
          <Divider orientation="center" />
        </Row>

        <Row gutter={[16, 16]}>
          <Col span={8}>
            <div className="label-fields-detail-form">
              {esES.BUY.PROVIDER.NAME}
            </div>
            <AutoComplete
              allowClear
              autoFocus
              onSearch={handleSearchProvider}
              onChange={handleChangeProvider}
              onSelect={handleSelectProvider}
              value={buyData.provider?.name}
              dataSource={providerOptions}
              name="providerName"
              className="search-field"
              size="large"
              placeholder={esES.BUY.PROVIDER.NAME}
            />
          </Col>
          
          <Col span={8}>
            <div className="label-fields-detail-form">
              {esES.BUY.PROVIDER.NIT}
            </div>
            <AutoComplete
              allowClear
              onSearch={(text) => handleSearchProvider(text, true)}
              onChange={(text, el) => handleChangeProvider(text, el, true)}
              onSelect={handleSelectProvider}
              value={buyData.provider?.nit}
              dataSource={providerOptions}
              name="providerNit"
              className="search-field"
              size="large"
              placeholder={esES.BUY.PROVIDER.NIT}
            />
          </Col>
          
          <Col span={8}>
            <div className="label-fields-detail-form">
              {esES.BUY.BILL_NUMBER}
            </div>
            <Input 
              size="large" 
              onInput={handleBillNumberInput}
              name="billNumber"
              value={buyData.billNumber}
              onChange={handleBillNumberChange}
              placeholder={esES.BUY.BILL_NUMBER}
            />
          </Col>
        </Row>

        <Row gutter={[8, 8]}>
          <Col span={24}>
            <div className="label-fields-detail-form">
              {esES.BUY.BRANCH_WAREHOUSE}
            </div>
            <Select
              name="warehouse"
              size="large"
              defaultActiveFirstOption
              allowClear
              showSearch
              value={buyData.warehouseId}
              onChange={handleWarehouseChange}
              className="select-field-detail-form"
              optionFilterProp="children"
              placeholder={esES.BUY.BRANCH_WAREHOUSE}
            >
              {warehouseOptions}
            </Select>
          </Col>
        </Row>

        <Row gutter={[8, 8]}>
          <Col>
            <div className="label-fields-detail-form">
              {esES.BUY.OBSERVATIONS}
            </div>
            <TextArea 
              rows={3}
              onChange={handleDescriptionChange}
              placeholder={esES.BUY.OBSERVATIONS}
              value={buyData.description}
            />
          </Col>
        </Row>
      </Content>
    </Layout>
  )
}