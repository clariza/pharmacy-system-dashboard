import { ADD_TYPE_CLIENT, EDIT_TYPE_CLIENT, DELETE_TYPE_CLIENT, FETCH_TYPE_CLIENT } from './actionsTypes';
import {
  postRequest,
  patchRequest,
  deleteRequest,
  fetchRequest,
  setDataStore,
  errorDataStore
} from './request';

import ConfigSite from './../configSite';

// Función helper para obtener el token de forma segura
const getAccessToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('accessToken');
  }
  return null;
};

const apiUrl = `${ConfigSite.SERVICE_URL}/typeClients`;

// Función helper para crear headers con token dinámico
const createAuthHeaders = () => {
  const token = getAccessToken();
  return token 
    ? { headers: { "Authorization": `Bearer ${token}` } }
    : { headers: {} };
};

export const create = (item) => {
  const messages = {
    success: 'Tipo de cliente ha sido creado satisfactoriamente!',
    error: 'Ocurrió un error al crear el tipo de cliente.'
  };

  return async (dispatch) => {
    try {
      const headerRequest = createAuthHeaders();
      const response = await postRequest(dispatch, apiUrl, item, headerRequest, messages);
      
      // Manejo más robusto de la respuesta
      const typeClient = response?.typeClient || response;
      dispatch(setDataStore(ADD_TYPE_CLIENT, { ...typeClient }));
      return typeClient;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const edit = (item) => {
  const messages = {
    success: 'Tipo de cliente ha sido actualizado satisfactoriamente!',
    error: 'Ocurrió un error al actualizar el tipo de cliente.'
  };

  return async (dispatch) => {
    try {
      const headerRequest = createAuthHeaders();
      const response = await patchRequest(dispatch, `${apiUrl}/${item.id}`, item, headerRequest, messages);
      
      const typeClient = response?.typeClient || response;
      dispatch(setDataStore(EDIT_TYPE_CLIENT, typeClient));
      return typeClient;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const remove = (id) => {
  const messages = {
    success: 'Tipo de cliente eliminado satisfactoriamente!',
    error: 'Ocurrió un error al eliminar el tipo de cliente.'
  };

  return async (dispatch) => {
    try {
      const headerRequest = createAuthHeaders();
      const result = await deleteRequest(dispatch, `${apiUrl}/${id}`, headerRequest, messages);
      dispatch(setDataStore(DELETE_TYPE_CLIENT, { id }));
      return result;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const fetchAll = (isNeedResponse = false) => {
  return async (dispatch) => {
    const messages = {
      success: 'Tipos de cliente listados correctamente',
      error: 'Ocurrió un error al listar los tipos de cliente.'
    };

    try {
      const headerRequest = createAuthHeaders();
      const response = await fetchRequest(dispatch, `${apiUrl}/`, headerRequest, messages, isNeedResponse);
      
      // Manejo más robusto de la respuesta
      const typeClients = response?.typeClients || response || [];
      dispatch(setDataStore(FETCH_TYPE_CLIENT, typeClients));
      return typeClients;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Acción para obtener un tipo de cliente específico por ID
export const fetchById = (id) => {
  return async (dispatch) => {
    const messages = {
      success: 'Tipo de cliente obtenido correctamente',
      error: 'Ocurrió un error al obtener el tipo de cliente.'
    };

    try {
      const headerRequest = createAuthHeaders();
      const result = await fetchRequest(dispatch, `${apiUrl}/${id}`, headerRequest, messages);
      return result;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Acción para obtener tipos de cliente activos solamente
export const fetchActiveTypes = () => {
  return async (dispatch) => {
    const messages = {
      success: 'Tipos de cliente activos obtenidos correctamente',
      error: 'Ocurrió un error al obtener los tipos de cliente activos.'
    };

    try {
      const headerRequest = createAuthHeaders();
      const response = await fetchRequest(dispatch, `${apiUrl}/active`, headerRequest, messages);
      
      const activeTypeClients = response?.typeClients || response || [];
      return activeTypeClients;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Acción para buscar tipos de cliente por nombre
export const searchByName = (name) => {
  return async (dispatch) => {
    const messages = {
      success: 'Búsqueda completada correctamente',
      error: 'Ocurrió un error al buscar tipos de cliente.'
    };

    try {
      const headerRequest = createAuthHeaders();
      const response = await fetchRequest(dispatch, `${apiUrl}/search?name=${encodeURIComponent(name)}`, headerRequest, messages);
      
      const typeClients = response?.typeClients || response || [];
      return typeClients;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Acción para cambiar el estado activo/inactivo de un tipo de cliente
export const toggleStatus = (id, isActive) => {
  const messages = {
    success: `Tipo de cliente ${isActive ? 'activado' : 'desactivado'} satisfactoriamente!`,
    error: 'Ocurrió un error al cambiar el estado del tipo de cliente.'
  };

  return async (dispatch) => {
    try {
      const headerRequest = createAuthHeaders();
      const item = { isActive };
      const response = await patchRequest(dispatch, `${apiUrl}/${id}/toggle`, item, headerRequest, messages);
      
      const typeClient = response?.typeClient || response;
      dispatch(setDataStore(EDIT_TYPE_CLIENT, typeClient));
      return typeClient;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Acción para verificar si un tipo de cliente está en uso
export const checkTypeInUse = (id) => {
  return async (dispatch) => {
    const messages = {
      success: 'Verificación completada',
      error: 'Ocurrió un error al verificar el tipo de cliente.'
    };

    try {
      const headerRequest = createAuthHeaders();
      const result = await fetchRequest(dispatch, `${apiUrl}/${id}/in-use`, headerRequest, messages);
      return result;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Acción para obtener estadísticas de tipos de cliente
export const getTypeClientStats = () => {
  return async (dispatch) => {
    const messages = {
      success: 'Estadísticas obtenidas correctamente',
      error: 'Ocurrió un error al obtener las estadísticas.'
    };

    try {
      const headerRequest = createAuthHeaders();
      const result = await fetchRequest(dispatch, `${apiUrl}/stats`, headerRequest, messages);
      return result;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Acción para limpiar el estado de tipos de cliente
export const clearTypeClients = () => {
  return (dispatch) => {
    dispatch(setDataStore(FETCH_TYPE_CLIENT, []));
  };
};

// Acción para actualizar múltiples tipos de cliente
export const updateMultipleTypes = (typeUpdates) => {
  return async (dispatch) => {
    const messages = {
      success: 'Tipos de cliente actualizados satisfactoriamente!',
      error: 'Ocurrió un error al actualizar los tipos de cliente.'
    };

    try {
      const headerRequest = createAuthHeaders();
      const response = await patchRequest(dispatch, `${apiUrl}/bulk`, { typeUpdates }, headerRequest, messages);
      
      // Asumiendo que la respuesta contiene los tipos actualizados
      const updatedTypeClients = response?.typeClients || response;
      if (Array.isArray(updatedTypeClients)) {
        updatedTypeClients.forEach(typeClient => {
          dispatch(setDataStore(EDIT_TYPE_CLIENT, typeClient));
        });
      }
      return updatedTypeClients;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Acción para obtener tipos de cliente con paginación
export const fetchWithPagination = (page = 1, limit = 10, filters = {}) => {
  return async (dispatch) => {
    const messages = {
      success: 'Tipos de cliente obtenidos correctamente',
      error: 'Ocurrió un error al obtener los tipos de cliente.'
    };

    try {
      const headerRequest = createAuthHeaders();
      const queryParams = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        ...filters
      });
      
      const response = await fetchRequest(dispatch, `${apiUrl}/paginated?${queryParams}`, headerRequest, messages);
      return response;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};