import { connect } from 'react-redux'
import { fetchAll } from './../actions/sale'

import SaleTableComponent from './../components/sale-component/sale-table/SaleTable'

const mapStateToProps = state => {
  return {
    response: state.response,
    sales: state.sales,
    loading: state.loading
  }
}

const mapDispatchToProps = dispatch => {
  return {
    onFecthAllSales: () => {
      dispatch(fetchAll(false));
    }
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(SaleTableComponent)
