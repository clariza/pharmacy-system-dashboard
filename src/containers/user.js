import { connect } from 'react-redux';
import { create, edit, fetchAll, remove } from '../actions/user';
import { fetchAll as fetchRoles } from '../actions/role';
import { fetchAll as fetchStatusUsers } from '../actions/status-user';
import { fetchAll as fetchWarehouses } from '../actions/warehouse';
import UserComponent from '../components/user-component/user-table';

const mapStateToProps = state => {
  return {
    users: state.users?.data || [], // Añadir protección contra undefined
    roles: state.roles?.data || [], // Añadir protección contra undefined
    warehouses: state.warehouses?.data || [], // Añadir protección contra undefined
    statusUsers: state.statusUsers?.data || [], // Añadir protección contra undefined
    response: state.response || {},
    loading: state.loading || false
  }
};

const mapDispatchToProps = dispatch => {
  return {
    onDelete: code => {
      if (remove) {
        dispatch(remove(code));
      } else {
        console.error('remove action is undefined');
      }
    },
    onFetchAllUser: (isNeedResponse) => {
      if (fetchAll) {
        dispatch(fetchAll(isNeedResponse));
      } else {
        console.error('fetchAll action is undefined');
      }
    },
    onFetchAllRole: (isNeedResponse) => {
      if (fetchRoles) {
        dispatch(fetchRoles(isNeedResponse));
      } else {
        console.error('fetchRoles action is undefined');
      }
    },
    onFetchAllStatusUser: (isNeedResponse) => {
      if (fetchStatusUsers) {
        dispatch(fetchStatusUsers(isNeedResponse));
      } else {
        console.error('fetchStatusUsers action is undefined');
      }
    },
    onFetchAllWarehouse: (isNeedResponse) => {
      if (fetchWarehouses) {
        dispatch(fetchWarehouses(isNeedResponse));
      } else {
        console.error('fetchWarehouses action is undefined');
      }
    },
    onSaveUser: (user, isNew) => {
      if (isNew) {
        if (create) {
          dispatch(create(user));
        } else {
          console.error('create action is undefined');
        }
      } else {
        if (edit) {
          dispatch(edit(user));
        } else {
          console.error('edit action is undefined');
        }
      }
    }
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(UserComponent);