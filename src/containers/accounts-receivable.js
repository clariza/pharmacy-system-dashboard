import { connect } from 'react-redux';
import { create, edit, fetchAll, remove } from '../actions/accounts-receivable';
import { fetchAll as fetchAllClient } from '../actions/client';
// import { fetchOrdersByClient } from '../actions/order';
import AccountReceivableComponent from '../components/accounts-receivable-component/accounts-receivable-table';

const mapStateToProps = state => {
  return {
    accountsReceivable: state.accountsReceivable,
    ordersClient: state.ordersClient,
    clients: state.clients,
    response: state.response,
    loading: state.loading
  }
};

const mapDispatchToProps = dispatch => {
  return {
    onDelete: id => {
      dispatch(remove(id));
    },
    onFetchAllAccountReceivable: () => {
      dispatch(fetchAll(false));
    },
    onFetchAllClient: () => {
      dispatch(fetchAllClient(false));
    },
    onFetchOrdersByClient: (code) => {
      // dispatch(fetchOrdersByClient(code, false));
    },
    onSaveAccountReceivable: (accountReceivable, isNew) => {
      if (isNew) {
        dispatch(create(accountReceivable));
      } else {
        dispatch(edit(accountReceivable));
      }
    }
  };
};

export default connect( mapStateToProps, mapDispatchToProps)(AccountReceivableComponent);
