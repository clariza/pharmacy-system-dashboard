import { ADD_INCOME, EDIT_INCOME, FETCH_INCOME, DELETE_INCOME, ERROR_INCOME } from "../actions/actionsTypes";

const incomeReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_INCOME: {
      return [...state, action.payload];
    }
    case EDIT_INCOME: {
      return state.map(income => income.id === action.payload.id ? action.payload : income);
    }
    case DELETE_INCOME: {
       return state.filter(income => income.id !== action.payload.id)
    }
    case FETCH_INCOME: {
      return action.payload
    }
    case ERROR_INCOME: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export default incomeReducer;
