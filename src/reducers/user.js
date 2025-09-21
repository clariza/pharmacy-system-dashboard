import { ADD_USER, EDIT_USER, FETCH_USER, DELETE_USER, ERROR_USER } from "../actions/actionsTypes";

const userReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_USER: {
      return [...state, action.payload];
    }
    case EDIT_USER: {
      return state.map(user => user.id === action.payload.id ? action.payload : user);
    }
    case DELETE_USER: {
       return state.filter(user => user.id !== action.payload.id)
    }
    case FETCH_USER: {
      return action.payload
    }
    case ERROR_USER: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export default userReducer;
