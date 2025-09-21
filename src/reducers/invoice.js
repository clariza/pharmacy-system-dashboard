import { ADD_INVOICE, EDIT_INVOICE, FETCH_INVOICE, DELETE_INVOICE, ERROR_INVOICE } from "../actions/actionsTypes";

const invoiceReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_INVOICE: {
      return [...state, action.payload];
    }
    case EDIT_INVOICE: {
      return state.map(invoice => invoice.id === action.payload.id ? action.payload : invoice);
    }
    case DELETE_INVOICE: {
       return state.filter(invoice => invoice.id !== action.payload.id)
    }
    case FETCH_INVOICE: {
      return action.payload
    }
    case ERROR_INVOICE: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export default invoiceReducer;
