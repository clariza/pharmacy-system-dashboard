import { ADD_TYPE_CLIENT, EDIT_TYPE_CLIENT, FETCH_TYPE_CLIENT, DELETE_TYPE_CLIENT, ERROR_TYPE_CLIENT } from "../actions/actionsTypes"

const typeClientReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_TYPE_CLIENT: {
      return [...state, action.payload]
    }
    case EDIT_TYPE_CLIENT: {
      return state.map(typeClient => typeClient.id === action.payload.id ? action.payload : typeClient)
    }
    case DELETE_TYPE_CLIENT: {
       return state.filter(typeClient => typeClient.id !== action.payload.id)
    }
    case FETCH_TYPE_CLIENT: {
      return action.payload
    }
    case ERROR_TYPE_CLIENT: {
      return action.payload
    }
    default: {
      return state
    }
  }
}

export default typeClientReducer
