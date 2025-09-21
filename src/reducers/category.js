import { ADD_CATEGORY, EDIT_CATEGORY, FETCH_CATEGORY, DELETE_CATEGORY, ERROR_CATEGORY } from "../actions/actionsTypes";

const categoryReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_CATEGORY: {
      return [...state, action.payload];
    }
    case EDIT_CATEGORY: {
      return state.map(category => category.id === action.payload.id ? action.payload : category);
    }
    case DELETE_CATEGORY: {
       return state.filter(category => category.id !== action.payload.id)
    }
    case FETCH_CATEGORY: {
      return action.payload
    }
    case ERROR_CATEGORY: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export default categoryReducer;
