import { connect } from 'react-redux'
import { create, edit, remove } from './../actions/buy'
import { fetchAll as fetchWarehouses } from '../actions/warehouse'
import { fetchAll as fetchProducts, create as createProduct, edit as editProduct } from '../actions/product'
import { fetchAll as fetchProviders } from '../actions/provider'
import { fetchAll as fetchMarks } from '../actions/mark'

import BuyComponent from '../components/buy-component'

const mapStateToProps = state => {
  return {
    response: state.response,
    products: state.products,
    warehouses: state.warehouses,
    providers: state.providers,
    marks: state.marks,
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
    onFetchAllWarehouses: () => {
      dispatch(fetchWarehouses(false))
    },
    onFetchAllProducts: () => {
      dispatch(fetchProducts(false))
    },
    onFetchAllProviders: () => {
      dispatch(fetchProviders(false))
    },
    onFetchAllMarks: () => {
      dispatch(fetchMarks(false))
    },
    onSaveProduct: (product, isNew) => {
      if (isNew) {
        dispatch(createProduct(product));
      } else {
        dispatch(editProduct(product));
      }
    }
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(BuyComponent)
