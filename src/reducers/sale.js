import { ADD_SALE, EDIT_SALE, FETCH_SALE, DELETE_SALE, ERROR_SALE } from '../actions/actionsTypes'

const sales = (state = [], action) => {
  switch (action.type) {
    case ADD_SALE: {
      return [...state, action.payload]
    }
    case EDIT_SALE: {
      return state.map(order => order.id === action.payload.id ? action.payload : order)
    }
    case FETCH_SALE: {
      return action.payload
    }
    case DELETE_SALE: {
       return state.filter(order => order.id !== action.payload.id)
    }
    case ERROR_SALE: {
      return action.payload
    }
    default: {
      return state
    }
  }
}

export default sales
