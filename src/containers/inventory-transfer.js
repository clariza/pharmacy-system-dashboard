import { connect } from 'react-redux';
import { fetchAll } from '../actions/inventory-input';
import { fetchAll as fetchAllwarehouses } from '../actions/warehouse'
import { 
  fetchProductsByWarehouse, 
  transferProducts,
  fetchAllTransfers
} from '../actions/inventory-transfer'
import TransferComponent from '../components/inventory-transfer-component/InventoryTransfer'

const mapStateToProps = state => {
  return {
    warehouses: state.warehouses,
    transfers: state.transfers,
    response: state.response,
    loading: state.loading
  }
};

const mapDispatchToProps = dispatch => {
  return {
    onFetchAllInventoryOutput: () => {
      dispatch(fetchAll(false));
    },
    onFetchAllWarehouses: () => {
      dispatch(fetchAllwarehouses(false))
    },
    onFetchAllTransfers: () => {
      dispatch(fetchAllTransfers(false))
    },
    onFetchProductsByWarehouse: (warehouseId) => {
      return dispatch(fetchProductsByWarehouse(warehouseId))
    },
    onTransferProducts: (warehouseSource, warehouseDestiny, productsTransfer, userId) => {
      dispatch(transferProducts(warehouseSource, warehouseDestiny, productsTransfer, userId))
    }
  }
}

export default connect( mapStateToProps, mapDispatchToProps)(TransferComponent)
