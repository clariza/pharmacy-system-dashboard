import { connect } from 'react-redux';
import { create, edit, fetchAll, remove } from '../actions/role';
import RoleComponent from './../components/role-component/role-table';

const mapStateToProps = state => {
  return {
    roles: state.roles,
    response: state.response,
    loading: state.loading
  }
};

const mapDispatchToProps = dispatch => {
  return {
    onDelete: id => {
      dispatch(remove(id));
    },
    onFetchAllRoles: () => {
      dispatch(fetchAll(false));
    },
    onSaveRole: (role, isNew) => {
      if (isNew) {
        dispatch(create(role));
      } else {
        dispatch(edit(role));
      }
    }
  };
};

export default connect( mapStateToProps, mapDispatchToProps)(RoleComponent);
