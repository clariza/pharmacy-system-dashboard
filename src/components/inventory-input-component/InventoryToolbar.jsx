import React, { useContext } from 'react'
import { Button, Select, AutoComplete } from 'antd'
import { ShoppingCartOutlined, PlusOutlined } from '@ant-design/icons'
import BuyContext from './../buy-component/buy-products-context'
import './inventory-input-toolbar.css'
import esES from './es_ES.json'

const { Option } = AutoComplete

export default function InventoryToolbar({ warehouses }) {
  const { 
    addEmptyProduct, 
    displayNewWarehouse, 
    inputInventoryData,
    setInputInventoryData
  } = useContext(BuyContext)

  const optWarehouse = warehouses.map(wh => (
    <Option key={wh.id} value={wh.id}>
      {wh.name}
    </Option>
  ))

  function updateInventoryData(warehouseId) {
    if (typeof setInputInventoryData === "function") {
      setInputInventoryData({
        ...inputInventoryData,
        warehouseId
      })
    }
  }

  return (
    <div className="inventory-toolbar-container">
      <Button 
        type="primary" 
        size="large" 
        onClick={addEmptyProduct}
        icon={<ShoppingCartOutlined />}
      >
        {esES.INVENTORY_TOOLBAR.ADD_ITEM}
      </Button>
      
      <Button 
        type="primary" 
        size="large" 
        onClick={displayNewWarehouse}
        icon={<PlusOutlined />}
      >
        {esES.INVENTORY_TOOLBAR.CREATE_WAREHOUSE}
      </Button>
      
      <span></span>
      
      <Select
        style={{width: '300px'}}
        name="warehouse"
        size="large"
        allowClear
        showSearch
        defaultActiveFirstOption
        optionFilterProp="children"
        value={inputInventoryData.warehouseId}
        onChange={(val) => updateInventoryData(val)}
        className="select-field-detail-form"
        placeholder={esES.INVENTORY_TOOLBAR.WAREHOUSE_BRANCH}
      >
        {optWarehouse}
      </Select>
    </div>
  )
}