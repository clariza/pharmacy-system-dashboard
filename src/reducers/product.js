import { ADD_PRODUCT, EDIT_PRODUCT, FETCH_PRODUCT, DELETE_PRODUCT, ERROR_PRODUCT } from "../actions/actionsTypes";

const productReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_PRODUCT: {
      return [...state, action.payload];
    }
    case EDIT_PRODUCT: {
      return state.map(product => product.id === action.payload.id ? action.payload : product);
    }
    case DELETE_PRODUCT: {
       return state.filter(product => product.id !== action.payload.id)
    }
    case FETCH_PRODUCT: {
      return action.payload
    }
    case ERROR_PRODUCT: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export default productReducer;
