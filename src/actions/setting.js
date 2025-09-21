import { ADD_SETTING, EDIT_SETTING, DELETE_SETTING, FETCH_SETTING } from './actionsTypes';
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

const apiUrl = `${ConfigSite.SERVICE_URL}/settings`;

// Función helper para crear headers con token dinámico
const createAuthHeaders = () => {
  const token = getAccessToken();
  return token 
    ? { headers: { "Authorization": `Bearer ${token}` } }
    : { headers: {} };
};

// Constantes para IDs específicos de configuraciones
const CONFIG_IDS = {
  ENTERPRISE_NAME: 1,
  NIT: 2
};

export const create = (item) => {
  const messages = {
    success: 'Configuración ha sido creada satisfactoriamente!',
    error: 'Ocurrió un error al crear la configuración.'
  };

  return async (dispatch) => {
    try {
      const headerRequest = createAuthHeaders();
      const response = await postRequest(dispatch, apiUrl, item, headerRequest, messages);
      
      // Manejo más robusto de la respuesta
      const settings = response?.settings || response;
      dispatch(setDataStore(ADD_SETTING, { ...settings }));
      return settings;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const edit = (item) => {
  const messages = {
    success: 'Configuración ha sido actualizada satisfactoriamente!',
    error: 'Ocurrió un error al actualizar la configuración.'
  };

  return async (dispatch) => {
    try {
      const headerRequest = createAuthHeaders();
      const response = await patchRequest(dispatch, `${apiUrl}/${item.id}`, item, headerRequest, messages);
      
      const setting = response?.setting || response;
      dispatch(setDataStore(EDIT_SETTING, setting));
      return setting;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Función genérica para actualizar configuraciones específicas
const updateSpecificSetting = async (dispatch, id, name, value) => {
  const messages = {
    success: 'Configuración ha sido actualizada satisfactoriamente!',
    error: 'Ocurrió un error al actualizar la configuración.'
  };

  const item = { name, value };

  try {
    const headerRequest = createAuthHeaders();
    const response = await patchRequest(dispatch, `${apiUrl}/${id}`, item, headerRequest, messages);
    
    const setting = response?.setting || response;
    dispatch(setDataStore(EDIT_SETTING, setting));
    return setting;
  } catch (error) {
    dispatch(errorDataStore(error));
    throw error;
  }
};

export const updateEnterpriseName = (value) => {
  return async (dispatch) => {
    return await updateSpecificSetting(dispatch, CONFIG_IDS.ENTERPRISE_NAME, 'enterpriseName', value);
  };
};

export const updateNit = (value) => {
  return async (dispatch) => {
    return await updateSpecificSetting(dispatch, CONFIG_IDS.NIT, 'nit', value);
  };
};

// Función genérica para actualizar cualquier configuración por nombre
export const updateSettingByName = (name, value, id) => {
  return async (dispatch) => {
    if (!id) {
      throw new Error('ID de configuración es requerido');
    }
    return await updateSpecificSetting(dispatch, id, name, value);
  };
};

export const remove = (id) => {
  const messages = {
    success: 'Configuración eliminada satisfactoriamente!',
    error: 'Ocurrió un error al eliminar la configuración.'
  };

  return async (dispatch) => {
    try {
      const headerRequest = createAuthHeaders();
      const result = await deleteRequest(dispatch, `${apiUrl}/${id}`, headerRequest, messages);
      dispatch(setDataStore(DELETE_SETTING, { id }));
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
      success: 'Configuraciones listadas correctamente',
      error: 'Ocurrió un error al listar las configuraciones.'
    };

    try {
      const headerRequest = createAuthHeaders();
      const response = await fetchRequest(dispatch, `${apiUrl}/`, headerRequest, messages, isNeedResponse);
      
      // Manejo más robusto de la respuesta
      const settings = response?.settings || response || [];
      dispatch(setDataStore(FETCH_SETTING, settings));
      return settings;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Acción para obtener una configuración específica
export const fetchById = (id) => {
  return async (dispatch) => {
    const messages = {
      success: 'Configuración obtenida correctamente',
      error: 'Ocurrió un error al obtener la configuración.'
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

// Acción para obtener configuración por nombre
export const fetchByName = (name) => {
  return async (dispatch) => {
    const messages = {
      success: 'Configuración obtenida correctamente',
      error: 'Ocurrió un error al obtener la configuración.'
    };

    try {
      const headerRequest = createAuthHeaders();
      const result = await fetchRequest(dispatch, `${apiUrl}/name/${name}`, headerRequest, messages);
      return result;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Acción para limpiar el estado de configuraciones
export const clearSettings = () => {
  return (dispatch) => {
    dispatch(setDataStore(FETCH_SETTING, []));
  };
};

// Acción para actualizar múltiples configuraciones
export const updateMultipleSettings = (settings) => {
  return async (dispatch) => {
    const messages = {
      success: 'Configuraciones actualizadas satisfactoriamente!',
      error: 'Ocurrió un error al actualizar las configuraciones.'
    };

    try {
      const headerRequest = createAuthHeaders();
      const response = await patchRequest(dispatch, `${apiUrl}/bulk`, { settings }, headerRequest, messages);
      
      // Asumiendo que la respuesta contiene las configuraciones actualizadas
      const updatedSettings = response?.settings || response;
      if (Array.isArray(updatedSettings)) {
        updatedSettings.forEach(setting => {
          dispatch(setDataStore(EDIT_SETTING, setting));
        });
      }
      return updatedSettings;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};