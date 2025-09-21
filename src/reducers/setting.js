import { ADD_SETTING, EDIT_SETTING, FETCH_SETTING, DELETE_SETTING, ERROR_SETTING } from "../actions/actionsTypes";

const settingReducer = (state = [], action) => {
  switch (action.type) {
    case ADD_SETTING: {
      return [...state, action.payload];
    }
    case EDIT_SETTING: {
      return state.map(resource => resource.id === action.payload.id ? action.payload : resource);
    }
    case DELETE_SETTING: {
       return state.filter(resource => resource.id !== action.payload.id)
    }
    case FETCH_SETTING: {
      return action.payload
    }
    case ERROR_SETTING: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export default settingReducer;
