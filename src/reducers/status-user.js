import { ADD_STATUS_USER, EDIT_STATUS_USER, FETCH_STATUS_USER, DELETE_STATUS_USER, ERROR_STATUS_USER } from "../actions/actionsTypes";

const stateUserReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_STATUS_USER: {
      return [...state, action.payload];
    }
    case EDIT_STATUS_USER: {
      return state.map(stateUser => stateUser.id === action.payload.id ? action.payload : stateUser);
    }
    case DELETE_STATUS_USER: {
       return state.filter(stateUser => stateUser.id !== action.payload.id)
    }
    case FETCH_STATUS_USER: {
      return action.payload
    }
    case ERROR_STATUS_USER: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export default stateUserReducer;
