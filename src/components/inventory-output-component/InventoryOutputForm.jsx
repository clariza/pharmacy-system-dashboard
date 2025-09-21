import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { Form, InputNumber, Button, DatePicker, AutoComplete, Select } from 'antd'
import { DollarOutlined } from '@ant-design/icons'
import esES from './es_ES.json'
import dayjs from 'dayjs'
import './inventory-output-form.css'

const DATE_FORMAT = 'DD/MM/YYYY'
const MAX_LENGTH_RESULT = 50

const { Option } = AutoComplete

// Valores por defecto para el estado del formulario
const DEFAULT_OUTPUT_DATA = {
  id: undefined,
  date: undefined,
  barcode: undefined,
  productId: undefined,
  productName: undefined,
  detailProductId: undefined,
  salePrice: undefined,
  quantity: undefined,
  expiration: undefined,
  warehouseId: undefined
}

function FormOutput(props = {}) {
  // Validación de props con valores por defecto
  const {
    defaultData = null,
    warehouses = [],
    products = [],
    save = () => console.warn('Save function not provided'),
    loading = false
  } = props

  // Estados del componente
  const [searchProducts, setSearchProducts] = useState([])
  const [isNew, setIsNew] = useState(false)
  const [outputData, setOutputData] = useState(DEFAULT_OUTPUT_DATA)
  
  // Instancia del formulario usando hooks de Ant Design v5
  const [form] = Form.useForm()

  // Effect para inicializar datos del formulario
  useEffect(() => {
    if (!defaultData) {
      setIsNew(true)
      setOutputData(DEFAULT_OUTPUT_DATA)
    } else {
      const warehouse = warehouses.find(w => w.name === defaultData.warehouse)
      const initialData = {
        id: defaultData.id,
        barcode: defaultData.barcode,
        expiration: defaultData.expiration,
        productId: defaultData.productId,
        detailProductId: defaultData.detailProductId,
        productName: defaultData.productName,
        salePrice: defaultData.salePrice,
        quantity: defaultData.quantity,
        warehouseId: warehouse ? warehouse.id : undefined
      }
      
      setOutputData(initialData)
      setIsNew(false)
      
      // Establecer valores iniciales en el formulario
      form.setFieldsValue({
        barcode: initialData.barcode,
        productName: initialData.productName,
        salePrice: initialData.salePrice,
        quantity: initialData.quantity,
        expiration: formatDate(initialData.expiration),
        warehouseId: initialData.warehouseId
      })
    }
  }, [defaultData, warehouses, form])

  // Función para formatear fechas usando dayjs
  const formatDate = useCallback((dateText) => {
    if (!dateText) return null
    return dayjs(dateText)
  }, [])

  // Handler para envío del formulario
  const handleSubmit = useCallback(async (values) => {
    try {
      if (save && typeof save === 'function') {
        const submitData = {
          id: outputData.id,
          productId: outputData.productId,
          salePrice: outputData.salePrice,
          quantity: outputData.quantity,
          expiration: outputData.expiration ? dayjs(outputData.expiration).format('YYYY-MM-DD') : null,
          warehouseId: outputData.warehouseId,
          detailProductId: outputData.detailProductId
        }

        await save(submitData, isNew)

        if (isNew) {
          handleReset()
        }
      }
    } catch (error) {
      console.error('Error submitting form:', error)
    }
  }, [outputData, isNew, save])

  // Handler para resetear el formulario
  const handleReset = useCallback(() => {
    setOutputData(DEFAULT_OUTPUT_DATA)
    setSearchProducts([])
    form.resetFields()
  }, [form])

  // Función de búsqueda de productos optimizada
  const onSearchProduct = useCallback((searchText, field) => {
    if (!Array.isArray(products)) {
      setSearchProducts([])
      return
    }

    if (!searchText || searchText === '') {
      // Limpiar formulario cuando no hay texto de búsqueda
      form.setFieldsValue({
        barcode: undefined,
        productName: undefined,
        productId: undefined
      })

      setOutputData(prev => ({
        ...prev, 
        barcode: undefined, 
        productName: undefined, 
        productId: undefined
      }))
      
      setSearchProducts([])
      return
    }

    let result = []
    const searchLower = searchText.toLowerCase()

    if (field === 'barcode') {
      result = products.filter(product =>
        product?.barcode && 
        typeof product.barcode === 'string' &&
        product.barcode.toLowerCase().startsWith(searchLower)
      )
    } else {
      result = products.filter(product => 
        product?.name &&
        typeof product.name === 'string' &&
        product.name.toLowerCase().startsWith(searchLower)
      )
    }

    // Limitar resultados para mejor rendimiento
    const limitedResult = result.length > MAX_LENGTH_RESULT 
      ? result.slice(0, MAX_LENGTH_RESULT) 
      : result

    setSearchProducts(limitedResult)
  }, [products, form])

  // Handler para seleccionar un producto
  const onSelectProduct = useCallback((productId) => {
    const product = products.find(p => String(p.id) === String(productId))
    
    if (!product) {
      console.warn('Product not found:', productId)
      return
    }

    const updatedData = {
      ...outputData, 
      productId: product.id,
      productName: product.name,
      barcode: product.barcode
    }

    setOutputData(updatedData)

    form.setFieldsValue({
      barcode: product.barcode,
      productName: product.name,
      productId: product.id
    })
  }, [products, outputData, form])

  // Renderizar opción de código de barras
  const renderOptionBarcode = useCallback((product) => (
    <Option key={product.id} value={String(product.id)}>
      <i>{product.barcode}</i> - {product.name}
    </Option>
  ), [])

  // Renderizar opción de nombre
  const renderOptionName = useCallback((product) => (
    <Option key={product.id} value={String(product.id)}>
      <i>{product.barcode}</i> - {product.name}
    </Option>
  ), [])

  // Options para warehouses memoizadas
  const warehouseOptions = useMemo(() => 
    warehouses?.map(wh => (
      <Option key={wh.id} value={wh.id}>
        {wh.name}
      </Option>
    )) || [], [warehouses]
  )

  // DataSource para AutoComplete memoizado
  const barcodeDataSource = useMemo(() => 
    searchProducts.map(renderOptionBarcode), 
    [searchProducts, renderOptionBarcode]
  )

  const nameDataSource = useMemo(() => 
    searchProducts.map(renderOptionName), 
    [searchProducts, renderOptionName]
  )

  return (
    <Form 
      form={form}
      onFinish={handleSubmit} 
      layout="vertical"
      autoComplete="off"
      preserve={false}
    >
      <Form.Item
        name="barcode"
        label="Código de Barras"
        rules={[{ required: true, message: esES?.FORM?.MESSAGE_EMPTY_FIELD || 'Campo requerido' }]}
        initialValue={outputData.barcode}
      >
        <AutoComplete
          size="large"
          allowClear
          style={{ width: '100%' }}
          options={barcodeDataSource}
          onSelect={onSelectProduct}
          onSearch={(val) => onSearchProduct(val, 'barcode')}
          placeholder="Código de Barras"
          filterOption={false}
        />
      </Form.Item>

      <Form.Item
        name="productName"
        label="Nombre del Producto"
        rules={[{ required: true, message: esES?.FORM?.MESSAGE_EMPTY_FIELD || 'Campo requerido' }]}
        initialValue={outputData.productName}
      >
        <AutoComplete
          size="large"
          allowClear
          style={{ width: '100%' }}
          options={nameDataSource}
          onSelect={onSelectProduct}
          onSearch={(val) => onSearchProduct(val, 'name')}
          placeholder="Nombre Item"
          filterOption={false}
        />
      </Form.Item>

      <Form.Item
        name="salePrice"
        label={esES?.PRODUCT?.PRICE_SALE || 'Precio de Venta'}
        rules={[{ required: true, message: esES?.FORM?.MESSAGE_EMPTY_FIELD || 'Campo requerido' }]}
        initialValue={outputData.salePrice}
      >
        <InputNumber 
          className="output-sales-price"
          size="large" 
          prefix={<DollarOutlined />} 
          placeholder={esES?.PRODUCT?.PRICE_SALE || 'Precio de Venta'}
          min={0}
          max={1000000}
          style={{ width: '100%' }}
          onChange={(val) => setOutputData(prev => ({ ...prev, salePrice: val }))}
        />
      </Form.Item>

      <Form.Item
        name="quantity"
        label={esES?.PRODUCT?.QUANTITY || 'Cantidad'}
        rules={[{ required: true, message: esES?.FORM?.MESSAGE_EMPTY_FIELD || 'Campo requerido' }]}
        initialValue={outputData.quantity}
      >
        <InputNumber 
          className="output-quantity"
          size="large" 
          placeholder={esES?.PRODUCT?.QUANTITY || 'Cantidad'}
          min={0}
          max={100000}
          style={{ width: '100%' }}
          onChange={(val) => setOutputData(prev => ({ ...prev, quantity: val }))}
        />
      </Form.Item>

      <Form.Item
        name="expiration"
        label={esES?.PRODUCT?.EXPIRATION || 'Fecha de Vencimiento'}
        initialValue={formatDate(outputData.expiration)}
      >
        <DatePicker 
          format={DATE_FORMAT} 
          className="output-expiration"
          placeholder={esES?.PRODUCT?.EXPIRATION || 'Fecha de Vencimiento'}
          style={{ width: '100%' }}
          size="large"
          onChange={(val) => setOutputData(prev => ({ ...prev, expiration: val }))}
        />
      </Form.Item>

      <Form.Item
        name="warehouseId"
        label="Almacén"
        rules={[{ required: true, message: esES?.FORM?.MESSAGE_EMPTY_FIELD || 'Campo requerido' }]}
        initialValue={outputData.warehouseId}
      >
        <Select
          showSearch
          allowClear
          placeholder="Seleccionar Almacén"
          optionFilterProp="children"
          size="large"
          style={{ width: '100%' }}
          onChange={(val) => setOutputData(prev => ({ ...prev, warehouseId: val }))}
          filterOption={(input, option) =>
            option?.children?.toLowerCase()?.includes(input.toLowerCase()) ?? false
          }
        >
          {warehouseOptions}
        </Select>
      </Form.Item>

      <Form.Item>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button 
            type="primary" 
            loading={loading} 
            htmlType="submit"
            size="large"
            style={{ flex: 1 }}
          >
            {esES?.FORM?.SAVE || 'Guardar'}
          </Button>
          {isNew && (
            <Button 
              onClick={handleReset}
              size="large"
              style={{ minWidth: '100px' }}
            >
              Limpiar
            </Button>
          )}
        </div>
      </Form.Item>
    </Form>
  )
}

export default FormOutput