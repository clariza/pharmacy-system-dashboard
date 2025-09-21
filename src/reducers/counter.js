import { INCREMENT_COUNTER_REQUEST, DECREMENT_COUNTER_REQUEST, RESET_COUNTER_REQUEST } from "../actions/actionsTypes";

const counterReducer = (state = 0, action) => {
  switch (action.type) {
    case INCREMENT_COUNTER_REQUEST: {
      return state + 1;
    }
    case DECREMENT_COUNTER_REQUEST: {
      return state - 1;
    }
    case RESET_COUNTER_REQUEST: {
      return (state = 0);
    }
    default: {
      return state;
    }
  }
};

export default counterReducer;
