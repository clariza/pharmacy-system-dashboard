import { 
  ADD_CLOSE_CASHIER, 
  FETCH_CLOSE_CASHIER
} from "../actions/actionsTypes"

const closeCashierReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_CLOSE_CASHIER: {
      return [...state, action.payload]
    }
    case FETCH_CLOSE_CASHIER: {
      return action.payload
    }
    default: {
      return state
    }
  }
}

export default closeCashierReducer
