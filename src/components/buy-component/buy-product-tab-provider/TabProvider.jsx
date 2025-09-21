import React, { memo } from 'react'
import BuyProductDetailForm from '../buy-products-detail-form/BuyProductDetailForm'

const TabProvider = memo(({ providers, warehouses, branches }) => {
  return (
    <BuyProductDetailForm  
      providers={providers} 
      branches={branches} 
      warehouses={warehouses}
    />
  )
})

TabProvider.displayName = 'TabProvider'

export default TabProvider