import { 
  ADD_OUTPUT, 
  EDIT_OUTPUT, 
  FETCH_OUTPUT, 
  DELETE_OUTPUT, 
  ERROR_OUTPUT, 
  FETCH_INVENTORY_QUERY_OUTPUTS, 
  FETCH_SALES_WAREHOUSE 
} from "../actions/actionsTypes";

export const outputs = (state = [], action) => {
  switch (action.type) {
    case ADD_OUTPUT: {
      return [...state, action.payload];
    }
    case EDIT_OUTPUT: {
      return state.map(output => output.id === action.payload.id ? action.payload : output);
    }
    case DELETE_OUTPUT: {
       return state.filter(output => output.id !== action.payload.id)
    }
    case FETCH_OUTPUT: {
      return action.payload
    }
    case ERROR_OUTPUT: {
      return action.payload
    }
    default: {
      return state;
    }
  }
}

export const queryOutputs = (state = [], action) => {
  switch (action.type) {
    case FETCH_INVENTORY_QUERY_OUTPUTS: {
      return action.payload
    }
    default: {
      return state;
    }
  }
}

export const salesByWarehouse = (state = [], action) => {
  switch (action.type) {
    case FETCH_SALES_WAREHOUSE: {
      return action.payload
    }
    default: {
      return state;
    }
  }
}
