import { ADD_ACCOUNT_RECEIVABLE, EDIT_ACCOUNT_RECEIVABLE, FETCH_ACCOUNT_RECEIVABLE, DELETE_ACCOUNT_RECEIVABLE, ERROR_ACCOUNT_RECEIVABLE } from "../actions/actionsTypes";

const accountReceivableReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_ACCOUNT_RECEIVABLE: {
      return [...state, action.payload];
    }
    case EDIT_ACCOUNT_RECEIVABLE: {
      return state.map(accountReceivable => accountReceivable.id === action.payload.id ? action.payload : accountReceivable);
    }
    case DELETE_ACCOUNT_RECEIVABLE: {
       return state.filter(accountReceivable => accountReceivable.id !== action.payload.id)
    }
    case FETCH_ACCOUNT_RECEIVABLE: {
      return action.payload
    }
    case ERROR_ACCOUNT_RECEIVABLE: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export default accountReceivableReducer;
