import { ADD_MARK, EDIT_MARK, FETCH_MARK, DELETE_MARK, ERROR_MARK } from "../actions/actionsTypes"

const markReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_MARK: {
      return [...state, action.payload]
    }
    case EDIT_MARK: {
      return state.map(mark => mark.id === action.payload.id ? action.payload : mark)
    }
    case DELETE_MARK: {
       return state.filter(mark => mark.id !== action.payload.id)
    }
    case FETCH_MARK: {
      return action.payload
    }
    case ERROR_MARK: {
      return action.payload
    }
    default: {
      return state
    }
  }
}

export default markReducer
