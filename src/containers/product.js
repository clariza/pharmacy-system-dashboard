import { connect } from 'react-redux'
import { create, edit, fetchAll, remove } from '../actions/product'
import { fetchAll as fetchAllMark } from '../actions/mark'
import ProductComponent from '../components/product-component/product-table'

const mapStateToProps = state => {
  return {
    products: state.products || [],
    marks: state.marks || [],
    response: state.response || null,
    loading: state.loading || false
  }
}

const mapDispatchToProps = dispatch => {
  return {
    onDelete: id => {
      dispatch(remove(id));
    },
    onFetchAllProduct: () => {
      dispatch(fetchAll(false));
    },
    onFetchAllMark: () => {
      dispatch(fetchAllMark(false));
    },
    onSaveProduct: (product, isNew) => {
      if (isNew) {
        dispatch(create(product));
      } else {
        dispatch(edit(product));
      }
    }
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(ProductComponent)