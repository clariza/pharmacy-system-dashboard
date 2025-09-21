import { ADD_PERMISSION, EDIT_PERMISSION, FETCH_PERMISSION, DELETE_PERMISSION, ERROR_PERMISSION } from "../actions/actionsTypes";

const permissionReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_PERMISSION: {
      return state.map(permission => {
        if (permission.idResource === action.payload.resource) {
          permission['idRoleResource'] = action.payload['id'];
          permission['create'] = action.payload['create'];
          permission['read'] = action.payload['read'];
          permission['update'] = action.payload['update'];
          permission['delete'] = action.payload['delete'];
        }

        return permission;
      });
    }
    case EDIT_PERMISSION: {
      return state.map(permission => {
        if (permission.idResource === action.payload.resource) {
          permission['create'] = action.payload['create'];
          permission['read'] = action.payload['read'];
          permission['update'] = action.payload['update'];
          permission['delete'] = action.payload['delete'];
        }

        return permission;
      });
    }
    case DELETE_PERMISSION: {
       return state.filter(PERMISSION => PERMISSION.idResource !== action.payload.resource)
    }
    case FETCH_PERMISSION: {
      return action.payload
    }
    case ERROR_PERMISSION: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export default permissionReducer;
