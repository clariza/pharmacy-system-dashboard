import { connect } from 'react-redux';
import { create, edit, fetchAll, remove } from '../actions/status-user';
import StatusUserComponent from '../components/status-user-component/status-user-table';

const mapStateToProps = state => {
  return {
    statusUsers: state.statusUsers,
    response: state.response,
    loading: state.loading
  }
};

const mapDispatchToProps = dispatch => {
  return {
    onDelete: id => {
      dispatch(remove(id));
    },
    onFetchAllStatusUser: () => {
      dispatch(fetchAll(false));
    },
    onSaveStatusUser: (stateUser, isNew) => {
      if (isNew) {
        dispatch(create(stateUser));
      } else {
        dispatch(edit(stateUser));
      }
    }
  };
};

export default connect( mapStateToProps, mapDispatchToProps)(StatusUserComponent);
