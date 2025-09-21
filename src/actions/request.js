import { useCallback, createContext, useContext, useEffect } from 'react';
import {
  RESPONSE_REQUEST,
  START_REQUEST,
  END_REQUEST,
  ERROR,
  INCREMENT_COUNTER_REQUEST,
  DECREMENT_COUNTER_REQUEST
} from './actionsTypes';
import axios from 'axios';

// Contexto para manejar tokens y configuración
const AuthContext = createContext(null);
const RequestContext = createContext(null);

// Hook para usar el contexto de autenticación
export const useAuthContext = () => {
  return useContext(AuthContext);
};

// Hook para usar el contexto de requests
export const useRequestContext = () => {
  return useContext(RequestContext);
};

// Hook personalizado para manejar tokens
export const useTokenManager = () => {
  const authContext = useAuthContext();
  
  const getAccessToken = useCallback(() => {
    return authContext?.accessToken || null;
  }, [authContext]);

  const getRefreshToken = useCallback(() => {
    return authContext?.refreshToken || null;
  }, [authContext]);

  const getRefreshTokenUrl = useCallback(() => {
    return authContext?.refreshTokenUrl || null;
  }, [authContext]);

  const updateTokens = useCallback((accessToken, refreshToken) => {
    if (authContext?.updateTokens) {
      authContext.updateTokens(accessToken, refreshToken);
    }
  }, [authContext]);

  return {
    getAccessToken,
    getRefreshToken,
    getRefreshTokenUrl,
    updateTokens
  };
};

// Funciones de acción básicas
export const startRequest = () => {
  return { type: START_REQUEST, payload: true };
};

export const endRequest = () => {
  return { type: END_REQUEST, payload: false };
};

export const incrementCounterRequest = () => {
  return { type: INCREMENT_COUNTER_REQUEST };
};

export const decrementCounterRequest = () => {
  return { type: DECREMENT_COUNTER_REQUEST };
};

// Hook para configurar el interceptor de axios
export const useAxiosInterceptor = () => {
  const tokenManager = useTokenManager();

  useEffect(() => {
    const refreshAccessToken = async () => {
      try {
        const refreshTokenEndpoint = tokenManager.getRefreshTokenUrl();
        const refreshToken = tokenManager.getRefreshToken();
        
        if (!refreshTokenEndpoint || !refreshToken) {
          throw new Error('Missing refresh token or endpoint');
        }

        const headerRequest = { 
          headers: { "Authorization": `Bearer ${refreshToken}` } 
        };

        const response = await axios.post(
          refreshTokenEndpoint, 
          { refresh_token: refreshToken }, 
          headerRequest
        );
        
        const token = response.data.authorization.accessToken;
        tokenManager.updateTokens(token, token);

        return token;
      } catch (error) {
        throw error;
      }
    };

    // Configurar interceptor
    const interceptor = axios.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;
        
        if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
          originalRequest._retry = true;
          try {
            const token = await refreshAccessToken();
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return axios(originalRequest);
          } catch (err) {
            throw error;
          }
        } else {
          return Promise.reject(error);
        }
      }
    );

    // Cleanup interceptor on unmount
    return () => {
      axios.interceptors.response.eject(interceptor);
    };
  }, [tokenManager]);
};

// Hook personalizado para requests
export const useRequestUtils = () => {
  const tokenManager = useTokenManager();

  /**
   * Function to send a POST request
   */
  const postRequest = useCallback(async (dispatch, url, item, headerRequest, messages, isNeedResponse = true) => {
    try {
      dispatch(startRequest());
      dispatch(incrementCounterRequest());
      
      const response = await axios.post(url, item, headerRequest);
      
      if (isNeedResponse) {
        successResponse(dispatch, messages.success, response.status);
        return response.data;
      } else {
        dispatch(endRequest());
        dispatch(decrementCounterRequest());
        return response.data;
      }
    } catch (error) {
      errorResponse(dispatch, 500, error, messages.error);
      throw error;
    }
  }, []);

  /**
   * Function to send a PATCH request
   */
  const patchRequest = useCallback(async (dispatch, url, item, headerRequest, messages, isNeedResponse = true) => {
    try {
      dispatch(startRequest());
      dispatch(incrementCounterRequest());
      
      const response = await axios.patch(url, item, headerRequest);
      
      if (isNeedResponse) {
        successResponse(dispatch, messages.success, response.status);
      } else {
        dispatch(endRequest());
        dispatch(decrementCounterRequest());
      }

      return response.data;
    } catch (error) {
      errorResponse(dispatch, 500, error, messages.error);
      throw error;
    }
  }, []);

  /**
   * Function to send a GET request
   */
  const fetchRequest = useCallback(async (dispatch, url, headerRequest, messages, isNeedResponse = true) => {
    try {
      dispatch(startRequest());
      dispatch(incrementCounterRequest());
      
      const response = await axios.get(url, headerRequest);
      
      if (isNeedResponse) {
        successResponse(dispatch, messages.success, response.status);
      } else {
        dispatch(endRequest());
        dispatch(decrementCounterRequest());
      }

      return response.data;
    } catch (error) {
      errorResponse(dispatch, 500, error, messages.error);
      throw error;
    }
  }, []);

  /**
   * Function to send a DELETE request
   */
  const deleteRequest = useCallback(async (dispatch, url, headerRequest, messages, isNeedResponse = true) => {
    try {
      dispatch(startRequest());
      dispatch(incrementCounterRequest());
      
      const response = await axios.delete(url, headerRequest);
      
      if (isNeedResponse) {
        successResponse(dispatch, messages.success, response.status);
      } else {
        dispatch(endRequest());
        dispatch(decrementCounterRequest());
      }

      return response.data;
    } catch (error) {
      errorResponse(dispatch, 500, error, messages.error);
      throw error;
    }
  }, []);

  return {
    postRequest,
    patchRequest,
    fetchRequest,
    deleteRequest
  };
};

/**
 * Function to send any kind of response to Redux
 */
export const sendResponse = (message, status) => {
  return { 
    type: RESPONSE_REQUEST, 
    payload: { 
      status, 
      message, 
      date: new Date() 
    } 
  };
};

/**
 * Function to send error responses to components
 */
export const errorResponse = (dispatch, status, error, message) => {
  dispatch(sendResponse(`${message}`, status));
  dispatch(endRequest());
  dispatch(decrementCounterRequest());
};

/**
 * Function to send success responses to components
 */
export const successResponse = (dispatch, message, status, responseFunction, dataFunction) => {
  dispatch(sendResponse(message, status));

  if (responseFunction && dataFunction) {
    dispatch(responseFunction(dataFunction));
  }

  dispatch(endRequest());
  dispatch(decrementCounterRequest());
};

/**
 * Function to send to Redux the data added in the store
 */
export const setDataStore = (actionType, data) => {
  return {
    type: actionType,
    payload: data
  };
};

/**
 * Function to update the ERROR state
 */
export const errorDataStore = (error) => {
  return { 
    type: ERROR, 
    payload: [] 
  };
};

// Exportaciones de contextos
export { AuthContext, RequestContext };

// Exportaciones legacy para compatibilidad
export const postRequest = async (dispatch, url, item, headerRequest, messages, isNeedResponse = true) => {
  console.warn('Función postRequest obsoleta. Usa useRequestUtils hook en su lugar.');
  // Implementación legacy si es necesaria
};

export const patchRequest = async (dispatch, url, item, headerRequest, messages, isNeedResponse = true) => {
  console.warn('Función patchRequest obsoleta. Usa useRequestUtils hook en su lugar.');
  // Implementación legacy si es necesaria
};

export const fetchRequest = async (dispatch, url, headerRequest, messages, isNeedResponse = true) => {
  console.warn('Función fetchRequest obsoleta. Usa useRequestUtils hook en su lugar.');
  // Implementación legacy si es necesaria
};

export const deleteRequest = async (dispatch, url, headerRequest, messages, isNeedResponse = true) => {
  console.warn('Función deleteRequest obsoleta. Usa useRequestUtils hook en su lugar.');
  // Implementación legacy si es necesaria
};

export const refreshAccessToken = async () => {
  console.warn('Función refreshAccessToken obsoleta. Usa useTokenManager hook en su lugar.');
  // Implementación legacy si es necesaria
};