import { ADD_UNIT, EDIT_UNIT, FETCH_UNIT, DELETE_UNIT, ERROR_UNIT } from "../actions/actionsTypes";

const unitReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_UNIT: {
      return [...state, action.payload];
    }
    case EDIT_UNIT: {
      return state.map(unit => unit.id === action.payload.id ? action.payload : unit);
    }
    case DELETE_UNIT: {
       return state.filter(unit => unit.id !== action.payload.id)
    }
    case FETCH_UNIT: {
      return action.payload
    }
    case ERROR_UNIT: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export default unitReducer;
