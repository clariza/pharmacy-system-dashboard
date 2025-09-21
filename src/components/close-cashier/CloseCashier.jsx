import React, { useState, useEffect } from 'react'
import { Tabs } from 'antd'
import { 
  OrderedListOutlined, 
  FilterOutlined 
} from '@ant-design/icons'
import TabCloseCashierTable from './TabCloseCashierTable'
import TabCloseCashierForm from './TabCloseCashierForm'
import esES from './es_ES.json'
import './CloseCashier.css'

export default function CloseCashier(props) {
  useEffect(() => {
    props.onFetchAllWarehouses()
  }, [props.onFetchAllWarehouses])

  const [currentTab, setCurrentTab] = useState('closecashier-form-tab')

  const items = [
    {
      key: 'closecashier-form-tab',
      label: (
        <span>
          <OrderedListOutlined />
          {esES.CLOSE_CASHIER.FORM_TITLE}
        </span>
      ),
      children: (
        <TabCloseCashierForm
          warehouses={props.warehouses}
          salesByWarehouse={props.salesByWarehouse}
          loading={props.loading}
          onFetchAllSalesByWarehouse={props.onFetchAllSalesByWarehouse}
          onCloseCashier={props.onCloseCashier}
          response={props.response}
        />
      )
    },
    {
      key: 'query-output-tab',
      label: (
        <span>
          <FilterOutlined />
          {esES.CLOSE_CASHIER.TABLE_TITLE}
        </span>
      ),
      children: (
        <TabCloseCashierTable 
          onFetchAllCloseCashiers={props.onFetchAllCloseCashiers}
          closeCashiers={props.closeCashiers}
        />
      )
    }
  ]

  return (
    <Tabs 
      onChange={setCurrentTab}
      activeKey={currentTab}
      className="container-closecashier-tabs"
      type="card"
      items={items}
    />
  )
}