import { ADD_WAREHOUSE, EDIT_WAREHOUSE, FETCH_WAREHOUSE, DELETE_WAREHOUSE, ERROR_WAREHOUSE } from "../actions/actionsTypes"

const warehouseReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_WAREHOUSE: {
      return [...state, action.payload]
    }
    case EDIT_WAREHOUSE: {
      return state.map(warehouse => warehouse.id === action.payload.id ? action.payload : warehouse)
    }
    case DELETE_WAREHOUSE: {
       return state.filter(warehouse => warehouse.id !== action.payload.id)
    }
    case FETCH_WAREHOUSE: {
      return action.payload
    }
    case ERROR_WAREHOUSE: {
      return action.payload
    }
    default: {
      return state
    }
  }
}

export default warehouseReducer
