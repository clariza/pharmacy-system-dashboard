import { connect } from 'react-redux';
import { fetchAll, queryOutputs, getSalesByWarehouse } from '../actions/inventory-output';
import { fetchAll as fetchAllwarehouses} from '../actions/warehouse'
import { fetchAll as fetchAllCloseCashiers, closeCashier } from '../actions/close-cashier'
import CloseCashierComponent from '../components/close-cashier/CloseCashier'

const mapStateToProps = state => {
  return {
    salesByWarehouse: state.salesByWarehouse,
    closeCashiers: state.closeCashiers,
    warehouses: state.warehouses,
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
    onQueryOutputs: (outputFilters) => {
      dispatch(queryOutputs(outputFilters))
    },
    onCloseCashier: (data) => {
      dispatch(closeCashier(data))
    },
    onFetchAllSalesByWarehouse: (warehouseId) => {
      dispatch(getSalesByWarehouse(warehouseId, false))
    },
    onFetchAllCloseCashiers: (warehouseId) => {
      dispatch(fetchAllCloseCashiers(warehouseId, false))
    },
  };
};

export default connect( mapStateToProps, mapDispatchToProps)(CloseCashierComponent);
