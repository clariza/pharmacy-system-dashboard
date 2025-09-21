import { ADD_SALE, EDIT_SALE, DELETE_SALE, FETCH_SALE } from './actionsTypes';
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

const apiUrl = `${ConfigSite.SERVICE_URL}/sales`;

// Función helper para crear headers con token dinámico
const createAuthHeaders = () => {
  const token = getAccessToken();
  return token 
    ? { headers: { "Authorization": `Bearer ${token}` } }
    : { headers: {} };
};

export const create = (item) => {
  const messages = {
    success: 'Venta ha sido creada satisfactoriamente!',
    error: 'Ocurrió un error al crear la venta.'
  };

  return async (dispatch) => {
    try {
      const headerRequest = createAuthHeaders();
      const result = await postRequest(dispatch, apiUrl, item, headerRequest, messages);
      dispatch(setDataStore(ADD_SALE, { ...result }));
      return result;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const edit = (item) => {
  const messages = {
    success: 'Venta ha sido actualizada satisfactoriamente!',
    error: 'Ocurrió un error al actualizar la venta.'
  };

  return async (dispatch) => {
    try {
      const headerRequest = createAuthHeaders();
      const result = await patchRequest(dispatch, `${apiUrl}/${item.id}`, item, headerRequest, messages);
      dispatch(setDataStore(EDIT_SALE, result));
      return result;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const remove = (id) => {
  const messages = {
    success: 'Venta eliminada satisfactoriamente!',
    error: 'Ocurrió un error al eliminar la venta.'
  };

  return async (dispatch) => {
    try {
      const headerRequest = createAuthHeaders();
      const result = await deleteRequest(dispatch, `${apiUrl}/${id}`, headerRequest, messages);
      dispatch(setDataStore(DELETE_SALE, { id }));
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
      success: 'Ventas listadas correctamente',
      error: 'Ocurrió un error al listar las ventas.'
    };

    try {
      const headerRequest = createAuthHeaders();
      const response = await fetchRequest(dispatch, `${apiUrl}/`, headerRequest, messages, isNeedResponse);
      
      // Manejo más robusto de la respuesta
      const sales = response?.sales || response || [];
      dispatch(setDataStore(FETCH_SALE, sales));
      return sales;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Acción adicional para limpiar el estado si es necesario
export const clearSales = () => {
  return (dispatch) => {
    dispatch(setDataStore(FETCH_SALE, []));
  };
};

// Acción para obtener una venta específica
export const fetchById = (id) => {
  return async (dispatch) => {
    const messages = {
      success: 'Venta obtenida correctamente',
      error: 'Ocurrió un error al obtener la venta.'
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