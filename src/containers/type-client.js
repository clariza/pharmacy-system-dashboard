import { connect } from 'react-redux';
import { create, edit, fetchAll, remove } from '../actions/type-client';
import TypeClientComponent from '../components/type-client-component/type-client-table';

const mapStateToProps = state => {
  return {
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
    onFetchAllTypeClient: () => {
      dispatch(fetchAll(false));
    },
    onSaveTypeClient: (typeClient, isNew) => {
      if (isNew) {
        dispatch(create(typeClient));
      } else {
        dispatch(edit(typeClient));
      }
    }
  };
};

export default connect( mapStateToProps, mapDispatchToProps)(TypeClientComponent);
