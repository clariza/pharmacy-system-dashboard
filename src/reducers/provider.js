import { 
  ADD_PROVIDER, 
  EDIT_PROVIDER, 
  FETCH_PROVIDER, 
  DELETE_PROVIDER, 
  ERROR_PROVIDER 
} from "../actions/actionsTypes"

// Estado inicial más robusto
const initialState = {
  data: [],
  loading: false,
  error: null,
  response: null
};

const providerReducer = (state = initialState, action) => {
  // Si el estado es undefined, devolver el estado inicial
  if (typeof state === 'undefined') {
    return initialState;
  }

  switch (action.type) {
    case ADD_PROVIDER: {
      return {
        ...state,
        data: Array.isArray(state.data) ? [...state.data, action.payload] : [action.payload],
        loading: false
      };
    }
    case EDIT_PROVIDER: {
      return {
        ...state,
        data: Array.isArray(state.data) ? 
          state.data.map(provider => 
            provider.id === action.payload.id ? action.payload : provider
          ) : [action.payload],
        loading: false
      };
    }
    case DELETE_PROVIDER: {
      return {
        ...state,
        data: Array.isArray(state.data) ? 
          state.data.filter(provider => provider.id !== action.payload.id) : [],
        loading: false
      };
    }
    case FETCH_PROVIDER: {
      return {
        ...state,
        data: Array.isArray(action.payload) ? action.payload : [],
        loading: false,
        error: null
      };
    }
    case ERROR_PROVIDER: {
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    }
    case 'PROVIDERS_LOADING': {
      return {
        ...state,
        loading: true
      };
    }
    default: {
      return state;
    }
  }
};

export default providerReducer;