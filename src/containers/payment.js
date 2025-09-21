import { connect } from 'react-redux';
import { create, edit, fetchAll, remove } from '../actions/payment';
import { fetchAll as fetchClients } from '../actions/client';
// import { fetchOrdersByClient } from '../actions/order';
import PayComponent from '../components/payment-component/payment-table';

const mapStateToProps = state => {
  return {
    payments: state.payments,
    ordersClient: state.ordersClient,
    clients: state.clients,
    orders: state.orders,
    response: state.response,
    loading: state.loading,
    counterRequest: state.counter
  }
};

const mapDispatchToProps = dispatch => {
  return {
    onDelete: id => {
      dispatch(remove(id));
    },
    onFetchAllPay: () => {
      dispatch(fetchAll(false));
    },
    onFetchAllClient: (isNeedResponse) => {
      dispatch(fetchClients(isNeedResponse));
    },
    onFetchOrdersByClient: (code) => {
      // dispatch(fetchOrdersByClient(code, false));
    },
    onSavePay: (pay, isNew) => {
      if (isNew) {
        dispatch(create(pay));
      } else {
        dispatch(edit(pay));
      }
    }
  };
};

export default connect( mapStateToProps, mapDispatchToProps)(PayComponent);
