import { FETCH_TRANSFERS } from "../actions/actionsTypes";

const transferReducer = (state = [], action) => {
  switch (action.type) {
    case FETCH_TRANSFERS: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export default transferReducer;
