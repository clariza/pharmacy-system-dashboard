import { ADD_CLIENT, EDIT_CLIENT, FETCH_CLIENT, DELETE_CLIENT, ERROR_CLIENT } from "../actions/actionsTypes";

const clientReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_CLIENT: {
      return [...state, action.payload];
    }
    case EDIT_CLIENT: {
      return state.map(client => client.id === action.payload.id ? action.payload : client);
    }
    case DELETE_CLIENT: {
       return state.filter(client => client.id !== action.payload.id)
    }
    case FETCH_CLIENT: {
      return action.payload
    }
    case ERROR_CLIENT: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export default clientReducer;
