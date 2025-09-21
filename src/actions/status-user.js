import { ADD_STATUS_USER, EDIT_STATUS_USER, DELETE_STATUS_USER, FETCH_STATUS_USER } from './actionsTypes';
import {
  postRequest,
  patchRequest,
  deleteRequest,
  fetchRequest,
  setDataStore,
  errorDataStore
} from './request';

import ConfigSite from '../configSite';

// Función helper para obtener el token de forma segura
const getAccessToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('accessToken');
  }
  return null;
};

const apiUrl = `${ConfigSite.SERVICE_URL}/statusUsers`;

// Función helper para crear headers con token dinámico
const createAuthHeaders = () => {
  const token = getAccessToken();
  return token 
    ? { headers: { "Authorization": `Bearer ${token}` } }
    : { headers: {} };
};

export const create = (item) => {
  const messages = {
    success: 'Estado de usuario ha sido creado satisfactoriamente!',
    error: 'Ocurrió un error al crear el estado de usuario.'
  };

  return async (dispatch) => {
    try {
      const headerRequest = createAuthHeaders();
      const response = await postRequest(dispatch, apiUrl, item, headerRequest, messages);
      
      // Manejo más robusto de la respuesta
      const statusUser = response?.statusUser || response;
      dispatch(setDataStore(ADD_STATUS_USER, { ...statusUser }));
      return statusUser;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const edit = (item) => {
  const messages = {
    success: 'Estado de usuario ha sido actualizado satisfactoriamente!',
    error: 'Ocurrió un error al actualizar el estado de usuario.'
  };

  return async (dispatch) => {
    try {
      const headerRequest = createAuthHeaders();
      const response = await patchRequest(dispatch, `${apiUrl}/${item.id}`, item, headerRequest, messages);
      
      const statusUser = response?.statusUser || response;
      dispatch(setDataStore(EDIT_STATUS_USER, statusUser));
      return statusUser;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const remove = (id) => {
  const messages = {
    success: 'Estado de usuario eliminado satisfactoriamente!',
    error: 'Ocurrió un error al eliminar el estado de usuario.'
  };

  return async (dispatch) => {
    try {
      const headerRequest = createAuthHeaders();
      const result = await deleteRequest(dispatch, `${apiUrl}/${id}`, headerRequest, messages);
      dispatch(setDataStore(DELETE_STATUS_USER, { id }));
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
      success: 'Estados de usuario listados correctamente',
      error: 'Ocurrió un error al listar los estados de usuario.'
    };

    try {
      const headerRequest = createAuthHeaders();
      const response = await fetchRequest(dispatch, `${apiUrl}/`, headerRequest, messages, isNeedResponse);
      
      // Manejo más robusto de la respuesta
      const statusUsers = response?.statusUsers || response || [];
      dispatch(setDataStore(FETCH_STATUS_USER, statusUsers));
      return statusUsers;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Acción para obtener un estado de usuario específico por ID
export const fetchById = (id) => {
  return async (dispatch) => {
    const messages = {
      success: 'Estado de usuario obtenido correctamente',
      error: 'Ocurrió un error al obtener el estado de usuario.'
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

// Acción para obtener estados activos solamente
export const fetchActiveStatuses = () => {
  return async (dispatch) => {
    const messages = {
      success: 'Estados activos obtenidos correctamente',
      error: 'Ocurrió un error al obtener los estados activos.'
    };

    try {
      const headerRequest = createAuthHeaders();
      const response = await fetchRequest(dispatch, `${apiUrl}/active`, headerRequest, messages);
      
      const activeStatusUsers = response?.statusUsers || response || [];
      return activeStatusUsers;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Acción para cambiar el estado activo/inactivo de un estado de usuario
export const toggleStatus = (id, isActive) => {
  const messages = {
    success: `Estado de usuario ${isActive ? 'activado' : 'desactivado'} satisfactoriamente!`,
    error: 'Ocurrió un error al cambiar el estado.'
  };

  return async (dispatch) => {
    try {
      const headerRequest = createAuthHeaders();
      const item = { isActive };
      const response = await patchRequest(dispatch, `${apiUrl}/${id}/toggle`, item, headerRequest, messages);
      
      const statusUser = response?.statusUser || response;
      dispatch(setDataStore(EDIT_STATUS_USER, statusUser));
      return statusUser;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Acción para obtener estados por nombre (búsqueda)
export const searchByName = (name) => {
  return async (dispatch) => {
    const messages = {
      success: 'Búsqueda completada correctamente',
      error: 'Ocurrió un error al buscar estados de usuario.'
    };

    try {
      const headerRequest = createAuthHeaders();
      const response = await fetchRequest(dispatch, `${apiUrl}/search?name=${encodeURIComponent(name)}`, headerRequest, messages);
      
      const statusUsers = response?.statusUsers || response || [];
      return statusUsers;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Acción para limpiar el estado
export const clearStatusUsers = () => {
  return (dispatch) => {
    dispatch(setDataStore(FETCH_STATUS_USER, []));
  };
};

// Acción para actualizar múltiples estados de usuario
export const updateMultipleStatuses = (statusUpdates) => {
  return async (dispatch) => {
    const messages = {
      success: 'Estados de usuario actualizados satisfactoriamente!',
      error: 'Ocurrió un error al actualizar los estados de usuario.'
    };

    try {
      const headerRequest = createAuthHeaders();
      const response = await patchRequest(dispatch, `${apiUrl}/bulk`, { statusUpdates }, headerRequest, messages);
      
      // Asumiendo que la respuesta contiene los estados actualizados
      const updatedStatusUsers = response?.statusUsers || response;
      if (Array.isArray(updatedStatusUsers)) {
        updatedStatusUsers.forEach(statusUser => {
          dispatch(setDataStore(EDIT_STATUS_USER, statusUser));
        });
      }
      return updatedStatusUsers;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Acción para verificar si un estado de usuario está en uso
export const checkStatusInUse = (id) => {
  return async (dispatch) => {
    const messages = {
      success: 'Verificación completada',
      error: 'Ocurrió un error al verificar el estado de usuario.'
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