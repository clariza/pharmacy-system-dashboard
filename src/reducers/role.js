import { ADD_ROLE, EDIT_ROLE, FETCH_ROLE, DELETE_ROLE, ERROR_ROLE } from "../actions/actionsTypes";

const roleReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_ROLE: {
      return [...state, action.payload];
    }
    case EDIT_ROLE: {
      return state.map(role => role.id === action.payload.id ? action.payload : role);
    }
    case DELETE_ROLE: {
       return state.filter(role => role.id !== action.payload.id)
    }
    case FETCH_ROLE: {
      return action.payload
    }
    case ERROR_ROLE: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export default roleReducer;
