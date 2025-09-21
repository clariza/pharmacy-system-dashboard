import { connect } from 'react-redux';
import { fetchAll } from '../actions/inventory-kardex';
import { fetchUniqueInputProducts as fetchProducts } from '../actions/inventory-input'
import KardexComponent from './../components/inventory-kardex-component/kardex-composed';

const mapStateToProps = state => {
  return {
    kardex: state.kardex,
    uniqueInputProducts: state.uniqueInputProducts,
    response: state.response,
    loading: state.loading
  }
};

const mapDispatchToProps = dispatch => {
  return {
    onFetchKardexByProductAndDate: (startDate, endDate, product) => {
      dispatch(fetchAll(startDate, endDate, product));
    },
    onFecthAllProductsBuy: () => {
      dispatch(fetchProducts(false));
    }
  };
};

export default connect( mapStateToProps, mapDispatchToProps)(KardexComponent);
