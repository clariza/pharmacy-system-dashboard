import { ADD_PAY, EDIT_PAY, FETCH_PAY, DELETE_PAY, ERROR_PAY } from "../actions/actionsTypes";

const payReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_PAY: {
      return [...state, action.payload];
    }
    case EDIT_PAY: {
      return state.map(pay => pay.id === action.payload.id ? action.payload : pay);
    }
    case DELETE_PAY: {
       return state.filter(pay => pay.id !== action.payload.id)
    }
    case FETCH_PAY: {
      return action.payload
    }
    case ERROR_PAY: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export default payReducer;
