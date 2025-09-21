import { connect } from 'react-redux'
import { create, edit, fetchAll, remove } from '../actions/warehouse'
import WarehouseComponent from '../components/warehouse-component/WarehouseTable'

const mapStateToProps = state => {
  return {
    warehouses: state.warehouses,
    response: state.response,
    loading: state.loading
  }
}

const mapDispatchToProps = dispatch => {
  return {
    onDelete: id => {
      dispatch(remove(id))
    },
    onFetchAllWarehouse: () => {
      dispatch(fetchAll(false))
    },
    onSaveWarehouse: (warehouse, isNew) => {
      if (isNew) {
        dispatch(create(warehouse))
      } else {
        dispatch(edit(warehouse))
      }
    }
  }
}

export default connect( mapStateToProps, mapDispatchToProps)(WarehouseComponent)
