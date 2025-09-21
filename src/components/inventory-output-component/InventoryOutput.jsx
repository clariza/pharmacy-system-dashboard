import React, { useState, useEffect, useCallback, useMemo, Suspense, ErrorBoundary } from 'react'
import { Tabs } from 'antd'
import { OrderedListOutlined, FilterOutlined } from '@ant-design/icons'
import TabTableOutput from './TabTableOutput'
import TabQueryOutput from './TabQueryOutput'

import esES from './es_ES.json'
import SaleContext from './../sale-component/sale-products-context'

const { TabPane } = Tabs

// HOC para validar y proporcionar props por defecto
const withSafeProps = (WrappedComponent) => {
  return function SafePropsComponent(props = {}) {
    // Props seguras con valores por defecto
    const safeProps = {
      products: (props.products && Array.isArray(props.products)) ? props.products : [],
      outputs: (props.outputs && Array.isArray(props.outputs)) ? props.outputs : [],
      warehouses: (props.warehouses && Array.isArray(props.warehouses)) ? props.warehouses : [],
      marks: (props.marks && Array.isArray(props.marks)) ? props.marks : [],
      queryOutputs: (props.queryOutputs && Array.isArray(props.queryOutputs)) ? props.queryOutputs : [],
      loading: Boolean(props.loading),
      response: props.response || null,
      onSaveOutput: props.onSaveOutput || (() => console.warn('onSaveOutput not provided')),
      onDelete: props.onDelete || (() => console.warn('onDelete not provided')),
      onQueryOutputs: props.onQueryOutputs || (() => console.warn('onQueryOutputs not provided')),
      onFetchAllProduct: props.onFetchAllProduct || (() => console.warn('onFetchAllProduct not provided')),
      onFetchAllMark: props.onFetchAllMark || (() => console.warn('onFetchAllMark not provided')),
      onFetchAllWarehouses: props.onFetchAllWarehouses || (() => console.warn('onFetchAllWarehouses not provided')),
      onFetchAllInventoryOutput: props.onFetchAllInventoryOutput || (() => console.warn('onFetchAllInventoryOutput not provided')),
      ...props // Permitir que otras props sobrescriban los valores por defecto
    }

    return <WrappedComponent {...safeProps} />
  }
}

// Wrapper seguro para TabTableOutput
const SafeTabTableOutput = withSafeProps((props = {}) => {
  // CRÍTICO: Destructuring seguro aquí
  const { 
    products = [], 
    outputs = [], 
    warehouses = [], 
    onSaveOutput = () => {} 
  } = props || {}
  
  try {
    return (
      <TabTableOutput
        products={products}
        outputs={outputs}
        warehouses={warehouses}
        onSaveOutput={onSaveOutput}
      />
    )
  } catch (error) {
    console.error('Error in TabTableOutput:', error)
    return (
      <div style={{ padding: '20px', textAlign: 'center', color: '#ff4d4f' }}>
        Error cargando la tabla de salidas
      </div>
    )
  }
})

// Wrapper seguro para TabQueryOutput
const SafeTabQueryOutput = withSafeProps((props = {}) => {
  // CRÍTICO: Destructuring seguro aquí - Esta es probablemente la línea que causa el error
  const { 
    outputs = [], 
    products = [], 
    marks = [], 
    queryOutputs = [], 
    warehouses = [] 
  } = props || {}
  
  try {
    return (
      <TabQueryOutput 
        outputs={outputs}
        products={products}
        marks={marks}
        queryOutputs={queryOutputs}
        warehouses={warehouses}
      />
    )
  } catch (error) {
    console.error('Error in TabQueryOutput:', error)
    return (
      <div style={{ padding: '20px', textAlign: 'center', color: '#ff4d4f' }}>
        Error cargando las consultas de salidas
      </div>
    )
  }
})

// Componente de Error Boundary
class TabErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Tab Error Boundary caught an error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ 
          padding: '20px', 
          textAlign: 'center',
          border: '1px solid #ff4d4f',
          borderRadius: '4px',
          backgroundColor: '#fff2f0',
          margin: '10px 0'
        }}>
          <h4 style={{ color: '#ff4d4f', marginBottom: '10px' }}>
            Error cargando el contenido
          </h4>
          <p style={{ color: '#666', marginBottom: '15px' }}>
            Ha ocurrido un error inesperado. Por favor, recarga la página.
          </p>
          <button 
            onClick={() => this.setState({ hasError: false, error: null })}
            style={{
              padding: '8px 16px',
              backgroundColor: '#1890ff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Intentar nuevamente
          </button>
        </div>
      )
    }

    return this.props.children
  }
}

// Componente de fallback para Suspense
const LoadingFallback = () => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    minHeight: '200px',
    fontSize: '14px',
    color: '#666'
  }}>
    Cargando inventario...
  </div>
)

// Configuración de tabs como constante
const TAB_KEYS = {
  LIST: 'list-output-tab',
  QUERY: 'query-output-tab'
}

export default function InventoryInput(props = {}) {
  // CRÍTICO: Validar props de entrada inmediatamente con destructuring seguro
  const validatedProps = useMemo(() => {
    // Asegurar que props sea un objeto válido
    const safeProps = props || {}
    
    const defaultProps = {
      products: [],
      outputs: [],
      warehouses: [],
      marks: [],
      queryOutputs: [],
      loading: false,
      response: null,
      onSaveOutput: () => console.warn('onSaveOutput not provided'),
      onDelete: () => console.warn('onDelete not provided'),
      onQueryOutputs: () => console.warn('onQueryOutputs not provided'),
      onFetchAllProduct: () => console.warn('onFetchAllProduct not provided'),
      onFetchAllMark: () => console.warn('onFetchAllMark not provided'),
      onFetchAllWarehouses: () => console.warn('onFetchAllWarehouses not provided'),
      onFetchAllInventoryOutput: () => console.warn('onFetchAllInventoryOutput not provided')
    }

    // Combinar props por defecto con props reales
    return { ...defaultProps, ...safeProps }
  }, [props])

  // Estado del tab activo
  const [currentTab, setCurrentTab] = useState(TAB_KEYS.LIST)

  // Effect para carga inicial de datos con manejo de errores
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Verificar que las funciones existan antes de llamarlas
        const fetchFunctions = [
          { fn: validatedProps?.onFetchAllProduct, name: 'onFetchAllProduct' },
          { fn: validatedProps?.onFetchAllMark, name: 'onFetchAllMark' },
          { fn: validatedProps?.onFetchAllWarehouses, name: 'onFetchAllWarehouses' },
          { fn: validatedProps?.onFetchAllInventoryOutput, name: 'onFetchAllInventoryOutput' }
        ]

        // Ejecutar cada función de manera segura
        for (const { fn, name } of fetchFunctions) {
          if (fn && typeof fn === 'function') {
            try {
              // Si la función retorna una Promise, esperarla
              const result = fn()
              if (result && typeof result.then === 'function') {
                await result
              }
            } catch (error) {
              console.error(`Error executing ${name}:`, error)
              // No interrumpir la carga de otros datos
            }
          } else {
            console.warn(`Function ${name} is not available or not a function`)
          }
        }
      } catch (error) {
        console.error('Error during initial data fetch:', error)
      }
    }

    fetchData()
  }, [
    validatedProps?.onFetchAllProduct,
    validatedProps?.onFetchAllMark,
    validatedProps?.onFetchAllWarehouses,
    validatedProps?.onFetchAllInventoryOutput
  ])

  // Handler para cambio de tab memoizado
  const onChangeTab = useCallback((value) => {
    setCurrentTab(value)
  }, [])

  // Handler para consulta de outputs memoizado con validación mejorada
  const onQueryOutputs = useCallback((filters) => {
    try {
      if (validatedProps?.onQueryOutputs && typeof validatedProps.onQueryOutputs === 'function') {
        // Validar que filters sea un objeto válido
        if (filters && typeof filters === 'object') {
          const result = validatedProps.onQueryOutputs(filters)
          // Si retorna una Promise, manejarla
          if (result && typeof result.then === 'function') {
            result.catch(error => {
              console.error('Error in onQueryOutputs:', error)
            })
          }
        } else {
          console.warn('Invalid filters provided to onQueryOutputs:', filters)
        }
      }
    } catch (error) {
      console.error('Error executing onQueryOutputs:', error)
    }
  }, [validatedProps?.onQueryOutputs])

  // Context value memoizado para evitar re-renders innecesarios con validación
  const contextValue = useMemo(() => {
    // Validar que las props necesarias estén definidas
    const safeContextValue = {
      onQueryOutputs,
      loading: validatedProps?.loading || false,
      response: validatedProps?.response || null,
      onDelete: validatedProps?.onDelete || (() => console.warn('onDelete function not provided'))
    }
    
    return safeContextValue
  }, [onQueryOutputs, validatedProps?.loading, validatedProps?.response, validatedProps?.onDelete])

  // Props para componentes memoizadas usando validatedProps con destructuring seguro
  const tabTableOutputProps = useMemo(() => ({
    products: validatedProps?.products || [],
    outputs: validatedProps?.outputs || [],
    warehouses: validatedProps?.warehouses || [],
    onSaveOutput: validatedProps?.onSaveOutput || (() => {})
  }), [
    validatedProps?.products, 
    validatedProps?.outputs, 
    validatedProps?.warehouses, 
    validatedProps?.onSaveOutput
  ])

  const tabQueryOutputProps = useMemo(() => ({
    outputs: validatedProps?.outputs || [],
    products: validatedProps?.products || [],
    marks: validatedProps?.marks || [],
    queryOutputs: validatedProps?.queryOutputs || [],
    warehouses: validatedProps?.warehouses || []
  }), [
    validatedProps?.outputs,
    validatedProps?.products,
    validatedProps?.marks,
    validatedProps?.queryOutputs,
    validatedProps?.warehouses
  ])

  // Configuración de tabs memoizada
  const tabItems = useMemo(() => [
    {
      key: TAB_KEYS.LIST,
      label: (
        <span>
          <OrderedListOutlined />
          {esES?.INVENTORY_OUTPUT?.OUTPUT_LIST || 'Lista de Salidas'}
        </span>
      ),
      children: (
        <TabErrorBoundary>
          <Suspense fallback={<LoadingFallback />}>
            <SafeTabTableOutput {...tabTableOutputProps} />
          </Suspense>
        </TabErrorBoundary>
      )
    },
    {
      key: TAB_KEYS.QUERY,
      label: (
        <span>
          <FilterOutlined />
          {esES?.INVENTORY_OUTPUT?.OUTPUT_QUERY || 'Consulta de Salidas'}
        </span>
      ),
      children: (
        <TabErrorBoundary>
          <Suspense fallback={<LoadingFallback />}>
            <SafeTabQueryOutput {...tabQueryOutputProps} />
          </Suspense>
        </TabErrorBoundary>
      )
    }
  ], [tabTableOutputProps, tabQueryOutputProps])

  return (
    <SaleContext.Provider value={contextValue}>
      <div className="container-inventory-input">
        <Suspense fallback={<LoadingFallback />}>
          <Tabs 
            onChange={onChangeTab}
            activeKey={currentTab}
            className="container-inventory-output-tabs"
            type="card"
            items={tabItems}
          />
        </Suspense>
      </div>
    </SaleContext.Provider>
  )
}