import { connect } from 'react-redux'
import { create, edit, remove } from './../actions/sale'
import { fetchAll as fetchUnits } from '../actions/unit'
import { 
  fetchAll as fetchWarehouseProducts, 
  fetchProductAvailabilityByWarehouse,
  fetchSalesByProduct,
  fetchTransfersByProduct
} from '../actions/warehouseProduct'
import { fetchAll as fetchClients } from '../actions/client'

import SaleComponent from '../components/sale-component'

const mapStateToProps = state => {
  return {
    response: state.response,
    units: state.units,
    warehouseProducts: state.warehouseProducts,
    clients: state.clients,
    loading: state.loading
  }
}

const mapDispatchToProps = dispatch => {
  return {
    onCreate: sale => {
      dispatch(create(sale))
    },
    onEdit: sale => {
      dispatch(edit(sale))
    },
    onDelete: id => {
      dispatch(remove(id))
    },
    onFetchUnits: () => {
      dispatch(fetchUnits(false))
    },
    onFecthAllWarehouseProducts: (warehouseId) => {
      dispatch(fetchWarehouseProducts(warehouseId, false))
    },
    onFetchProductAvailabilityByWarehouse: (productId) => {
      return dispatch(fetchProductAvailabilityByWarehouse(productId, false))
    },
    onFetchSalesByProduct: (productId) => {
      return dispatch(fetchSalesByProduct(productId, false))
    },
    onFetchTransfersByProduct: (productId) => {
      return dispatch(fetchTransfersByProduct(productId, false))
    },
    onFecthAllClients: () => {
      dispatch(fetchClients(false));
    }
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(SaleComponent)
