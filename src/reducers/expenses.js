import { ADD_EXPENSES, EDIT_EXPENSES, FETCH_EXPENSES, DELETE_EXPENSES, ERROR_EXPENSES } from "../actions/actionsTypes";

const expensesReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_EXPENSES: {
      return [...state, action.payload];
    }
    case EDIT_EXPENSES: {
      return state.map(expenses => expenses.id === action.payload.id ? action.payload : expenses);
    }
    case DELETE_EXPENSES: {
       return state.filter(expenses => expenses.id !== action.payload.id)
    }
    case FETCH_EXPENSES: {
      return action.payload
    }
    case ERROR_EXPENSES: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export default expensesReducer;
