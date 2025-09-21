import { ADD_ACCOUNT_COLLECTED, EDIT_ACCOUNT_COLLECTED, FETCH_ACCOUNT_COLLECTED, DELETE_ACCOUNT_COLLECTED, ERROR_ACCOUNT_COLLECTED } from "../actions/actionsTypes";

const accountCollectedReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_ACCOUNT_COLLECTED: {
      return [...state, action.payload];
    }
    case EDIT_ACCOUNT_COLLECTED: {
      return state.map(accountCollected => accountCollected.id === action.payload.id ? action.payload : accountCollected);
    }
    case DELETE_ACCOUNT_COLLECTED: {
       return state.filter(accountCollected => accountCollected.id !== action.payload.id)
    }
    case FETCH_ACCOUNT_COLLECTED: {
      return action.payload
    }
    case ERROR_ACCOUNT_COLLECTED: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export default accountCollectedReducer;
