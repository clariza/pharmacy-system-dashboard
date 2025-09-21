import { FETCH_KARDEX } from "../actions/actionsTypes";

const kardexReducer = (state = [], action) => {
  switch (action.type) {
    case FETCH_KARDEX: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export default kardexReducer;
