import { ADD_DELIVERY_ORDER, EDIT_DELIVERY_ORDER, FETCH_DELIVERY_ORDER, DELETE_DELIVERY_ORDER, ERROR_DELIVERY_ORDER } from "../actions/actionsTypes";

const deliveryOrderReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_DELIVERY_ORDER: {
      return [...state, action.payload];
    }
    case EDIT_DELIVERY_ORDER: {
      return state.map(unit => unit.id === action.payload.id ? action.payload : unit);
    }
    case DELETE_DELIVERY_ORDER: {
       return state.filter(unit => unit.id !== action.payload.id)
    }
    case FETCH_DELIVERY_ORDER: {
      return action.payload
    }
    case ERROR_DELIVERY_ORDER: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export default deliveryOrderReducer;
