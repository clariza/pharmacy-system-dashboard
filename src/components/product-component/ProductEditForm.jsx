import React, { useState, useMemo, useCallback } from 'react'
import { Form, Input, Button, Select, AutoComplete } from 'antd'
import { BookOutlined, BarcodeOutlined, ExperimentOutlined } from '@ant-design/icons';
import esES from './es_ES.json'

const { TextArea } = Input
const { Option, OptGroup } = Select

const MAX_LENGTH_RESULT = 50

function ProductEditForm(props) {
  const { save, marks = [], products = [], defaultData } = props

  const [id, setId] = useState(defaultData?.id || undefined)
  const [name, setName] = useState(defaultData?.name || undefined)
  const [active, setActive] = useState(defaultData?.active || undefined)
  const [barcode, setBarcode] = useState(defaultData?.barcode || undefined)
  const [markId, setMarkId] = useState(defaultData?.markId || undefined)
  const [description, setDescription] = useState(defaultData?.description || undefined)
  const [searchProducts, setSearchProducts] = useState([])
  const [form] = Form.useForm()

  // Memoizar el grupo de marcas para evitar recálculos innecesarios
  const markGroup = useMemo(() => (
    <OptGroup label={esES.PRODUCT.MARK}>
      {marks.map(mark =>
        <Option key={mark.id} value={mark.id}>
          {mark.name}
        </Option>
      )}
    </OptGroup>
  ), [marks])

  const handleSubmit = useCallback((values) => {
    if (save && typeof save === 'function') {
      save({
        id,
        name,
        active,
        barcode,
        markId,
        description
      }, false)
    }
  }, [save, id, name, active, barcode, markId, description])

  const onSearchProduct = useCallback((searchText, searchCriteria) => {
    if (searchText && searchText !== '') {
      let result = products.filter(product => 
        product[searchCriteria] && 
        typeof product[searchCriteria] === 'string' &&
        product[searchCriteria].toLowerCase().startsWith(searchText.toLowerCase())
      )

      if (result.length > MAX_LENGTH_RESULT) {
        result = result.slice(0, MAX_LENGTH_RESULT)
      }

      setSearchProducts(result)
    } else {
      setSearchProducts([])
    }
  }, [products])

  const onSelectProduct = useCallback((productId) => {
    const product = searchProducts.find(p => productId === String(p.id))
    if (product) {
      setId(product.id)
      setName(product.name)
      setBarcode(product.barcode)
      setActive(product.active)
      setMarkId(product.markId)
      setDescription(product.description)
      
      // Actualizar los valores del formulario
      form.setFieldsValue({
        name: product.name,
        barcode: product.barcode,
        active: product.active,
        markId: product.markId,
        description: product.description
      })
    }
  }, [searchProducts, form])

  const clearProductSelected = useCallback(() => {
    setId(undefined)
    setName(undefined)
    setBarcode(undefined)
    setActive(undefined)
    setMarkId(undefined)
    setDescription(undefined)
    form.resetFields()
  }, [form])

  const handleNameInput = useCallback((e) => {
    const value = e.target.value.toUpperCase()
    setName(value)
    form.setFieldsValue({ name: value })
  }, [form])

  const handleBarcodeInput = useCallback((e) => {
    const value = e.target.value.toUpperCase()
    setBarcode(value)
    form.setFieldsValue({ barcode: value })
  }, [form])

  const handleActiveInput = useCallback((e) => {
    const value = e.target.value.toUpperCase()
    setActive(value)
    form.setFieldsValue({ active: value })
  }, [form])

  const handleDescriptionChange = useCallback((e) => {
    setDescription(e.target.value)
  }, [])

  const handleMarkChange = useCallback((value) => {
    setMarkId(value)
  }, [])

  const renderNameOption = useCallback((product) => {
    return(
      <Option key={product.id} value={String(product.id)} label={product.name}>
        <i>{product.name}</i> - {product.barcode}
      </Option>
    )
  }, [])

  const renderBarcodeOption = useCallback((product) => {
    return(
      <Option key={product.id} value={String(product.id)} label={product.barcode}>
        <i>{product.barcode}</i> - {product.name}
      </Option>
    )
  }, [])

  const initialValues = useMemo(() => ({
    name: name,
    barcode: barcode,
    active: active,
    markId: markId,
    description: description
  }), [name, barcode, active, markId, description])

  return (
    <Form 
      form={form}
      onFinish={handleSubmit}
      layout="vertical"
      initialValues={initialValues}
    >
      <Form.Item
        name="name"
        label={esES.PRODUCT.NAME}
        rules={[{required: true, message: esES.PRODUCT.FORM.MESSAGE_EMPTY_FIELD}]}
      >
        <AutoComplete
          size="default"
          allowClear
          style={{ width: '100%' }}
          options={searchProducts.map(renderNameOption)}
          onSelect={onSelectProduct}
          onSearch={(val) => onSearchProduct(val, 'name')}
          onChange={(val) => setName(val)}
          optionLabelProp="label"
        >
          <Input 
            onChange={handleNameInput}
            prefix={<BookOutlined />} 
            name="name" 
            autoComplete="off"
            placeholder={esES.PRODUCT.NAME}
          />
        </AutoComplete>
      </Form.Item>

      <Form.Item
        name="barcode"
        label={esES.PRODUCT.BARCODE}
      >
        <AutoComplete
          size="default"
          allowClear
          style={{ width: '100%' }}
          options={searchProducts.map(renderBarcodeOption)}
          onSelect={onSelectProduct}
          onSearch={(val) => onSearchProduct(val, 'barcode')}
          onChange={(val) => setBarcode(val)}
          optionLabelProp="label"
        >
          <Input 
            onChange={handleBarcodeInput}
            prefix={<BarcodeOutlined />}
            name="barcode" 
            autoComplete="off" 
            placeholder={esES.PRODUCT.BARCODE}
          />
        </AutoComplete>
      </Form.Item>

      <Form.Item
        name="active"
        label={esES.PRODUCT.ACTIVE}
      >
        <Input 
          onChange={handleActiveInput}
          autoComplete="off"
          prefix={<ExperimentOutlined />} 
          name="active" 
          placeholder={esES.PRODUCT.ACTIVE}
        />
      </Form.Item>

      <Form.Item
        name="markId"
        label={esES.PRODUCT.MARK}
        rules={[{required: true, message: esES.PRODUCT.FORM.MESSAGE_EMPTY_FIELD}]}
      >
        <Select 
          showSearch
          allowClear={true}
          onChange={handleMarkChange}
          placeholder={esES.PRODUCT.MARK}
          optionFilterProp="children"
          filterOption={(input, option) => {
            return option.children
              .toString()
              .toLowerCase()
              .includes(input.toLowerCase())
            }
          }
        >
          {markGroup}
        </Select>
      </Form.Item>

      <Form.Item
        name="description"
        label={esES.PRODUCT.DESCRIPTION}
      >
        <TextArea 
          rows={2} 
          onChange={handleDescriptionChange}
          name="description" 
          placeholder={esES.PRODUCT.DESCRIPTION} 
        />
      </Form.Item>

      <Form.Item>
        <Button type="primary" block htmlType="submit">
          {esES.PRODUCT.FORM.SAVE}
        </Button>
      </Form.Item>
    </Form>
  )
}

export default ProductEditForm