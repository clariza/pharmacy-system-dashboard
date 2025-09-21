import { ADD_INPUT, EDIT_INPUT, FETCH_INPUT, FETCH_INPUT_UNIQUE_PRODUCTS, FETCH_INVENTORY_QUERY_INPUTS, DELETE_INPUT, ERROR_INPUT } from "../actions/actionsTypes";

export const inputs = (state = [], action) => {
  switch (action.type) {
    case ADD_INPUT: {
      return [...state, action.payload];
    }
    case EDIT_INPUT: {
      return state.map(input => input.id === action.payload.id ? action.payload : input);
    }
    case DELETE_INPUT: {
       return state.filter(input => input.id !== action.payload.id)
    }
    case FETCH_INPUT: {
      return action.payload
    }
    case ERROR_INPUT: {
      return action.payload
    }
    default: {
      return state;
    }
  }
}

export const uniqueInputProducts = (state = [], action) => {
  switch (action.type) {
    case FETCH_INPUT_UNIQUE_PRODUCTS: {
      return action.payload
    }
    default: {
      return state;
    }
  }
}

export const queryInputs = (state = [], action) => {
  switch (action.type) {
    case FETCH_INVENTORY_QUERY_INPUTS: {
      return action.payload
    }
    default: {
      return state;
    }
  }
}
