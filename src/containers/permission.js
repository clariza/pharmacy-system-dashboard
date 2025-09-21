import { connect } from 'react-redux';
import { create, edit, getResourcesByRole, remove } from '../actions/permission';
import { fetchAll as fetchRoles } from '../actions/role';
import PermissionComponent from '../components/permission-component/permission';

const mapStateToProps = state => {
  return {
    permissions: state.permissions,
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
    onFetchAllPermissions: (idRole) => {
      dispatch(getResourcesByRole(idRole));
    },
    onFetchAllRoles: () => {
      dispatch(fetchRoles(false));
    },
    onSavePermissions: (permissions) => {
      if (Array.isArray(permissions) && permissions.length > 0) {
        const filteredPermissions = permissions.filter(p => p.idRole !== undefined);
        for (let permission of filteredPermissions) {
          if (permission.idRoleResource) {
            dispatch(edit(permission));
          } else {
            dispatch(create(permission));
          }
        }
      }
    }
  };
};

export default connect( mapStateToProps, mapDispatchToProps)(PermissionComponent);
