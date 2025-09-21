import { ADD_PACKING, EDIT_PACKING, FETCH_PACKING, DELETE_PACKING, ERROR_PACKING } from "../actions/actionsTypes";

const packingReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_PACKING: {
      return [...state, action.payload]
    }
    case EDIT_PACKING: {
      return state.map(packing => packing.id === action.payload.id ? action.payload : packing)
    }
    case DELETE_PACKING: {
       return state.filter(packing => packing.id !== action.payload.id)
    }
    case FETCH_PACKING: {
      return action.payload
    }
    case ERROR_PACKING: {
      return action.payload
    }
    default: {
      return state;
    }
  }
}

export default packingReducer
