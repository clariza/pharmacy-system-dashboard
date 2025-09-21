import { ADD_TYPE_USER, EDIT_TYPE_USER, FETCH_TYPE_USER, DELETE_TYPE_USER, ERROR_TYPE_USER } from "../actions/actionsTypes";

const typeUserReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_TYPE_USER: {
      return [...state, action.payload];
    }
    case EDIT_TYPE_USER: {
      return state.map(typeUser => typeUser.id === action.payload.id ? action.payload : typeUser);
    }
    case DELETE_TYPE_USER: {
       return state.filter(typeUser => typeUser.id !== action.payload.id)
    }
    case FETCH_TYPE_USER: {
      return action.payload
    }
    case ERROR_TYPE_USER: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export default typeUserReducer;
