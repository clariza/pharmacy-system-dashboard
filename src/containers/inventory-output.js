import { connect } from 'react-redux';
import { create, edit, fetchAll, remove, queryOutputs } from '../actions/inventory-output';
import { fetchAll as fetchAllProduct} from '../actions/product';
import { fetchAll as fetchAllMark} from '../actions/mark'
import { fetchAll as fetchAllwarehouses} from '../actions/warehouse'
import OutputComponent from '../components/inventory-output-component/InventoryOutput'

const mapStateToProps = state => {
  return {
    outputs: state.outputs,
    queryOutputs: state.queryOutputs,
    users: state.users,
    warehouses: state.warehouses,
    marks: state.marks,
    products: state.products,
    response: state.response,
    loading: state.loading
  }
};

const mapDispatchToProps = dispatch => {
  return {
    onDelete: id => {
      dispatch(remove(id));
    },
    onFetchAllInventoryOutput: () => {
      dispatch(fetchAll(false));
    },
    onFetchAllProduct: () => {
      dispatch(fetchAllProduct(false));
    },
    onFetchAllMark: () => {
      dispatch(fetchAllMark(false))
    },
    onFetchAllWarehouses: () => {
      dispatch(fetchAllwarehouses(false))
    },
    onSaveOutput: (output, isNew) => {
      if (isNew) {
        dispatch(create(output));
      } else {
        dispatch(edit(output));
      }
    },
    onQueryOutputs: (outputFilters) => {
      dispatch(queryOutputs(outputFilters))
    },
  };
};

export default connect( mapStateToProps, mapDispatchToProps)(OutputComponent);
