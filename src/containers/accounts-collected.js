import { connect } from 'react-redux';
import { create, edit, fetchAll, remove } from '../actions/accounts-collected';
import { fetchAll as fetchAllClient } from '../actions/client';
// import { fetchOrdersByClient } from '../actions/order';
import AccountCollectedComponent from '../components/accounts-collected-component/accounts-collected-table';

const mapStateToProps = state => {
  return {
    accountsCollected: state.accountsCollected,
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
    onFetchAllAccountCollected: () => {
      dispatch(fetchAll(false));
    },
    onFetchAllClient: () => {
      dispatch(fetchAllClient(false));
    },
    onFetchOrdersByClient: (code) => {
      // dispatch(fetchOrdersByClient(code, false));
    },
    onSaveAccountCollected: (accountCollected, isNew) => {
      if (isNew) {
        dispatch(create(accountCollected));
      } else {
        dispatch(edit(accountCollected));
      }
    }
  };
};

export default connect( mapStateToProps, mapDispatchToProps)(AccountCollectedComponent);
