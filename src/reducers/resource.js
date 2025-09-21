import { ADD_RESOURCE, EDIT_RESOURCE, FETCH_RESOURCE, DELETE_RESOURCE, ERROR_RESOURCE } from "../actions/actionsTypes";

const resourceReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_RESOURCE: {
      return [...state, action.payload];
    }
    case EDIT_RESOURCE: {
      return state.map(resource => resource.id === action.payload.id ? action.payload : resource);
    }
    case DELETE_RESOURCE: {
       return state.filter(resource => resource.id !== action.payload.id)
    }
    case FETCH_RESOURCE: {
      return action.payload
    }
    case ERROR_RESOURCE: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export default resourceReducer;
