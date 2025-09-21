import { connect } from 'react-redux'
import { create, edit, fetchAll, remove, queryInputs } from '../actions/inventory-input'
import { fetchAll as fetchAllwarehouses, create as createWarehouse} from '../actions/warehouse'
import { fetchAll as fetchAllProduct} from '../actions/product'
import { fetchAll as fetchAllMark} from '../actions/mark'
import InputComponent from '../components/inventory-input-component/InventoryInput'

const mapStateToProps = state => {
  return {
    inputs: state.inputs,
    warehouses: state.warehouses,
    marks: state.marks,
    products: state.products,
    queryInputs: state.queryInputs,
    response: state.response,
    loading: state.loading
  }
}

const mapDispatchToProps = dispatch => {
  return {
    onDelete: id => {
      dispatch(remove(id))
    },
    onFetchAllInventoryInput: () => {
      dispatch(fetchAll(false))
    },
    onFetchAllWarehouses: () => {
      dispatch(fetchAllwarehouses(false))
    },
    onFetchAllProduct: () => {
      dispatch(fetchAllProduct(false))
    },
    onFetchAllMark: () => {
      dispatch(fetchAllMark(false))
    },
    onSaveWarehouse: (warehouse) => {
      dispatch(createWarehouse(warehouse))
    },
    onQueryInputs: (inputFilters) => {
      dispatch(queryInputs(inputFilters))
    },
    onSaveInput: (input, isNew) => {
      if (isNew) {
        dispatch(create(input))
      } else {
        dispatch(edit(input))
      }
    }
  }
}

export default connect( mapStateToProps, mapDispatchToProps)(InputComponent)
