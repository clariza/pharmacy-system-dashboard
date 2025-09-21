import { ADD_WAREHOUSE_PRODUCT, EDIT_WAREHOUSE_PRODUCT, FETCH_WAREHOUSE_PRODUCT, DELETE_WAREHOUSE_PRODUCT, ERROR_WAREHOUSE_PRODUCT } from "../actions/actionsTypes"

const warehouseProductReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_WAREHOUSE_PRODUCT: {
      return [...state, action.payload]
    }
    case EDIT_WAREHOUSE_PRODUCT: {
      return state.map(warehouseProduct => warehouseProduct.id === action.payload.id ? action.payload : warehouseProduct)
    }
    case DELETE_WAREHOUSE_PRODUCT: {
       return state.filter(warehouseProduct => warehouseProduct.id !== action.payload.id)
    }
    case FETCH_WAREHOUSE_PRODUCT: {
      return action.payload
    }
    case ERROR_WAREHOUSE_PRODUCT: {
      return action.payload
    }
    default: {
      return state
    }
  }
}

export default warehouseProductReducer
