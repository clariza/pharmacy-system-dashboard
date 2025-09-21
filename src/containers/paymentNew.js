import { connect } from 'react-redux';
import { fetchAllPaymentsByOrder, create, edit } from '../actions/payment';
// import { fetchOrdersByClient } from '../actions/order';
import { fetchAll as fetchClients } from '../actions/client';
import PaymentComponent from '../components/payment-component/payment-composed';

const mapStateToProps = state => {
  return {
    payments: state.payments,
    ordersClient: state.ordersClient,
    clients: state.clients,
    response: state.response,
    loading: state.loading
  }
};

const mapDispatchToProps = dispatch => {
  return {
    onFetchAllPaymentsByOrder: (id) => {
      dispatch(fetchAllPaymentsByOrder(id));
    },
    onFetchAllClient: () => {
      dispatch(fetchClients(false));
    },
    onFetchOrdersByClient: (codeClient) => {
      // dispatch(fetchOrdersByClient(codeClient));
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

export default connect( mapStateToProps, mapDispatchToProps)(PaymentComponent);
