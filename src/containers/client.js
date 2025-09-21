import { connect } from 'react-redux';
import { create, edit, fetchAll, remove } from '../actions/client';
import { fetchAll as fetchAllTypeClient } from '../actions/type-client';
import ClientComponent from '../components/client-component/client-table';

const mapStateToProps = state => {
  return {
    clients: state.clients,
    typeClients: state.typeClients,
    response: state.response,
    loading: state.loading
  }
};

const mapDispatchToProps = dispatch => {
  return {
    onDelete: id => {
      dispatch(remove(id));
    },
    onFetchAllClient: () => {
      dispatch(fetchAll(false));
    },
    onFetchAllTypeClient: () => {
      dispatch(fetchAllTypeClient(false));
    },
    onSaveClient: (client, isNew) => {
      if (isNew) {
        dispatch(create(client));
      } else {
        dispatch(edit(client));
      }
    }
  };
};

export default connect( mapStateToProps, mapDispatchToProps)(ClientComponent);
