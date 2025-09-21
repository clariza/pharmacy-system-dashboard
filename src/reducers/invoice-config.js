import { ADD_INVOICE_CONFIG, EDIT_INVOICE_CONFIG, FETCH_INVOICE_CONFIG, DELETE_INVOICE_CONFIG, ERROR_INVOICE_CONFIG } from "../actions/actionsTypes";

const invoiceConfigReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_INVOICE_CONFIG: {
      return [...state, action.payload];
    }
    case EDIT_INVOICE_CONFIG: {
      return state.map(invoice => invoice.id === action.payload.id ? action.payload : invoice);
    }
    case DELETE_INVOICE_CONFIG: {
       return state.filter(invoice => invoice.id !== action.payload.id)
    }
    case FETCH_INVOICE_CONFIG: {
      return action.payload
    }
    case ERROR_INVOICE_CONFIG: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export default invoiceConfigReducer;
