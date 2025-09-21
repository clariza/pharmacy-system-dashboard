import { ADD_TYPE_USER, EDIT_TYPE_USER, DELETE_TYPE_USER, FETCH_TYPE_USER } from './actionsTypes';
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

const apiUrl = `${ConfigSite.SERVICE_URL}/userTypes`;

// Función helper para crear headers con token dinámico
const createAuthHeaders = () => {
  const token = getAccessToken();
  return token 
    ? { headers: { "Authorization": `Bearer ${token}` } }
    : { headers: {} };
};

export const create = (item) => {
  const messages = {
    success: 'Tipo de usuario ha sido creado satisfactoriamente!',
    error: 'Ocurrió un error al crear el tipo de usuario.'
  };

  return async (dispatch) => {
    try {
      const headerRequest = createAuthHeaders();
      const response = await postRequest(dispatch, apiUrl, item, headerRequest, messages);
      
      // Manejo más robusto de la respuesta
      const typeUser = response?.userType || response?.typeUser || response;
      dispatch(setDataStore(ADD_TYPE_USER, { ...typeUser }));
      return typeUser;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const edit = (item) => {
  const messages = {
    success: 'Tipo de usuario ha sido actualizado satisfactoriamente!',
    error: 'Ocurrió un error al actualizar el tipo de usuario.'
  };

  return async (dispatch) => {
    try {
      const headerRequest = createAuthHeaders();
      const response = await patchRequest(dispatch, `${apiUrl}/${item.id}`, item, headerRequest, messages);
      
      const typeUser = response?.userType || response?.typeUser || response;
      dispatch(setDataStore(EDIT_TYPE_USER, typeUser));
      return typeUser;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const remove = (id) => {
  const messages = {
    success: 'Tipo de usuario eliminado satisfactoriamente!',
    error: 'Ocurrió un error al eliminar el tipo de usuario.'
  };

  return async (dispatch) => {
    try {
      const headerRequest = createAuthHeaders();
      const result = await deleteRequest(dispatch, `${apiUrl}/${id}`, headerRequest, messages);
      dispatch(setDataStore(DELETE_TYPE_USER, { id }));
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
      success: 'Tipos de usuario listados correctamente',
      error: 'Ocurrió un error al listar los tipos de usuario.'
    };

    try {
      const headerRequest = createAuthHeaders();
      const response = await fetchRequest(dispatch, `${apiUrl}/`, headerRequest, messages, isNeedResponse);
      
      // Manejo más robusto de la respuesta con múltiples posibles estructuras
      let typeUsers = [];
      if (response?.userTypes) {
        typeUsers = response.userTypes;
      } else if (response?.typeUsers) {
        typeUsers = response.typeUsers;
      } else if (Array.isArray(response)) {
        typeUsers = response;
      }
      
      dispatch(setDataStore(FETCH_TYPE_USER, typeUsers));
      return typeUsers;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Acción para obtener un tipo de usuario específico por ID
export const fetchById = (id) => {
  return async (dispatch) => {
    const messages = {
      success: 'Tipo de usuario obtenido correctamente',
      error: 'Ocurrió un error al obtener el tipo de usuario.'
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

// Acción para obtener tipos de usuario activos solamente
export const fetchActiveTypes = () => {
  return async (dispatch) => {
    const messages = {
      success: 'Tipos de usuario activos obtenidos correctamente',
      error: 'Ocurrió un error al obtener los tipos de usuario activos.'
    };

    try {
      const headerRequest = createAuthHeaders();
      const response = await fetchRequest(dispatch, `${apiUrl}/active`, headerRequest, messages);
      
      let activeTypeUsers = [];
      if (response?.userTypes) {
        activeTypeUsers = response.userTypes;
      } else if (response?.typeUsers) {
        activeTypeUsers = response.typeUsers;
      } else if (Array.isArray(response)) {
        activeTypeUsers = response;
      }
      
      return activeTypeUsers;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Acción para obtener tipos de usuario con permisos específicos
export const fetchByPermissions = (permissions) => {
  return async (dispatch) => {
    const messages = {
      success: 'Tipos de usuario con permisos obtenidos correctamente',
      error: 'Ocurrió un error al obtener los tipos de usuario por permisos.'
    };

    try {
      const headerRequest = createAuthHeaders();
      const permissionsQuery = Array.isArray(permissions) 
        ? permissions.join(',') 
        : permissions;
      
      const response = await fetchRequest(
        dispatch, 
        `${apiUrl}/permissions?perms=${encodeURIComponent(permissionsQuery)}`, 
        headerRequest, 
        messages
      );
      
      let typeUsers = [];
      if (response?.userTypes) {
        typeUsers = response.userTypes;
      } else if (response?.typeUsers) {
        typeUsers = response.typeUsers;
      } else if (Array.isArray(response)) {
        typeUsers = response;
      }
      
      return typeUsers;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Acción para buscar tipos de usuario por nombre
export const searchByName = (name) => {
  return async (dispatch) => {
    const messages = {
      success: 'Búsqueda completada correctamente',
      error: 'Ocurrió un error al buscar tipos de usuario.'
    };

    try {
      const headerRequest = createAuthHeaders();
      const response = await fetchRequest(
        dispatch, 
        `${apiUrl}/search?name=${encodeURIComponent(name)}`, 
        headerRequest, 
        messages
      );
      
      let typeUsers = [];
      if (response?.userTypes) {
        typeUsers = response.userTypes;
      } else if (response?.typeUsers) {
        typeUsers = response.typeUsers;
      } else if (Array.isArray(response)) {
        typeUsers = response;
      }
      
      return typeUsers;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Acción para cambiar el estado activo/inactivo de un tipo de usuario
export const toggleStatus = (id, isActive) => {
  const messages = {
    success: `Tipo de usuario ${isActive ? 'activado' : 'desactivado'} satisfactoriamente!`,
    error: 'Ocurrió un error al cambiar el estado del tipo de usuario.'
  };

  return async (dispatch) => {
    try {
      const headerRequest = createAuthHeaders();
      const item = { isActive };
      const response = await patchRequest(dispatch, `${apiUrl}/${id}/toggle`, item, headerRequest, messages);
      
      const typeUser = response?.userType || response?.typeUser || response;
      dispatch(setDataStore(EDIT_TYPE_USER, typeUser));
      return typeUser;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Acción para verificar si un tipo de usuario está en uso
export const checkTypeInUse = (id) => {
  return async (dispatch) => {
    const messages = {
      success: 'Verificación completada',
      error: 'Ocurrió un error al verificar el tipo de usuario.'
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

// Acción para obtener estadísticas de tipos de usuario
export const getUserTypeStats = () => {
  return async (dispatch) => {
    const messages = {
      success: 'Estadísticas obtenidas correctamente',
      error: 'Ocurrió un error al obtener las estadísticas de tipos de usuario.'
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

// Acción para actualizar permisos de un tipo de usuario
export const updatePermissions = (id, permissions) => {
  const messages = {
    success: 'Permisos actualizados satisfactoriamente!',
    error: 'Ocurrió un error al actualizar los permisos.'
  };

  return async (dispatch) => {
    try {
      const headerRequest = createAuthHeaders();
      const item = { permissions };
      const response = await patchRequest(dispatch, `${apiUrl}/${id}/permissions`, item, headerRequest, messages);
      
      const typeUser = response?.userType || response?.typeUser || response;
      dispatch(setDataStore(EDIT_TYPE_USER, typeUser));
      return typeUser;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Acción para limpiar el estado de tipos de usuario
export const clearUserTypes = () => {
  return (dispatch) => {
    dispatch(setDataStore(FETCH_TYPE_USER, []));
  };
};

// Acción para clonar un tipo de usuario
export const cloneUserType = (id, newName) => {
  const messages = {
    success: 'Tipo de usuario clonado satisfactoriamente!',
    error: 'Ocurrió un error al clonar el tipo de usuario.'
  };

  return async (dispatch) => {
    try {
      const headerRequest = createAuthHeaders();
      const item = { newName };
      const response = await postRequest(dispatch, `${apiUrl}/${id}/clone`, item, headerRequest, messages);
      
      const typeUser = response?.userType || response?.typeUser || response;
      dispatch(setDataStore(ADD_TYPE_USER, { ...typeUser }));
      return typeUser;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Acción para obtener tipos de usuario con paginación
export const fetchWithPagination = (page = 1, limit = 10, filters = {}) => {
  return async (dispatch) => {
    const messages = {
      success: 'Tipos de usuario obtenidos correctamente',
      error: 'Ocurrió un error al obtener los tipos de usuario.'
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