import { ADD_REASON, EDIT_REASON, FETCH_REASON, DELETE_REASON, ERROR_REASON } from "../actions/actionsTypes";

const reasonReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_REASON: {
      return [...state, action.payload];
    }
    case EDIT_REASON: {
      return state.map(reason => reason.id === action.payload.id ? action.payload : reason);
    }
    case DELETE_REASON: {
       return state.filter(reason => reason.id !== action.payload.id)
    }
    case FETCH_REASON: {
      return action.payload
    }
    case ERROR_REASON: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export default reasonReducer;
