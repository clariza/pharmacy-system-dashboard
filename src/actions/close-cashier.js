import {
  FETCH_CLOSE_CASHIER, 
  ADD_CLOSE_CASHIER
} from './actionsTypes';

import { 
  postRequest, 
  fetchRequest, 
  setDataStore, 
  errorDataStore 
} from './request';

import ConfigSite from './../configSite';

// Función para obtener el token de acceso de forma segura
const getAccessToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('accessToken');
  }
  return null;
};

// Función para obtener los headers con el token actualizado
const getHeaders = () => {
  const ACCESS_TOKEN = getAccessToken();
  return { headers: {"Authorization" : `Bearer ${ACCESS_TOKEN}`} };
};

const apiUrl = `${ConfigSite.SERVICE_URL}/close/cashier`;

export const closeCashier = (item) => {
  return async (dispatch) => {
    const messages = {
      success: 'Cierre de caja satisfactorio!',
      error: 'Ocurrió un error al cerrar caja.'
    };

    try {
      const { closeCashier } = await postRequest(dispatch, `${apiUrl}`, item, getHeaders(), messages);
      dispatch(setDataStore(ADD_CLOSE_CASHIER, closeCashier));
    } catch(error) {
      dispatch(errorDataStore(error));
    }
  };
};

export const fetchAll = (warehouseId, isNeedResponse) => {
  return async (dispatch) => {
    const messages = {
      success: 'Cierres de caja listados',
      error: 'Ocurrió un error al listar cierres de caja.'
    };

    try {
      const { closeCashiers } = await fetchRequest(dispatch, `${apiUrl}/${warehouseId}`, getHeaders(), messages, isNeedResponse);
      dispatch(setDataStore(FETCH_CLOSE_CASHIER, closeCashiers));
    } catch (error) {
      dispatch(errorDataStore(error));
    }
  };
};