import { ADD_ACCOUNT_RECEIVABLE, EDIT_ACCOUNT_RECEIVABLE, DELETE_ACCOUNT_RECEIVABLE, FETCH_ACCOUNT_RECEIVABLE } from './actionsTypes';
import { postRequest, patchRequest, deleteRequest, fetchRequest, setDataStore, errorDataStore } from './request';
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

const apiUrl = `${ConfigSite.SERVICE_URL}/clientAccounts`;

export const create = (item) => {
  const messages = {
    success: 'Cuenta por cobrar ha sido creada satisfactoriamente!',
    error: 'Ocurrió un error al crear Cuenta por cobrar.'
  };

  return async (dispatch) => {
    try {
      const result = await postRequest(dispatch, `${apiUrl}`, item, getHeaders(), messages);
      dispatch(setDataStore(ADD_ACCOUNT_RECEIVABLE, { ...result }));
    } catch (error) {
      dispatch(errorDataStore(error));
    }
  };
};

export const edit = (item) => {
  const messages = {
    success: 'Cuenta por cobrar ha sido actualizada satisfactoriamente!',
    error: 'Ocurrió un error al actualizar Cuenta por cobrar.'
  };

  return async (dispatch) => {
    try {
      const result = await patchRequest(dispatch, `${apiUrl}/${item.id}`, item, getHeaders(), messages);
      dispatch(setDataStore(EDIT_ACCOUNT_RECEIVABLE, result));
    } catch (error) {
      dispatch(errorDataStore(error));
    }
  };
};

export const remove = (id) => {
  const messages = {
    success: 'Cuenta por cobrar eliminada satisfactoriamente!',
    error: 'Ocurrió un error al eliminar Cuenta por cobrar.'
  };

  return async (dispatch) => {
    try {
      await deleteRequest(dispatch, `${apiUrl}/${id}`, getHeaders(), messages);
      dispatch(setDataStore(DELETE_ACCOUNT_RECEIVABLE, { id }));
    } catch (error) {
      dispatch(errorDataStore(error));
    }
  };
};

export const fetchAll = (isNeedResponse) => {
  return async (dispatch) => {
    const messages = {
      success: 'Cuentas por cobrar listadas',
      error: 'Ocurrió un error al listar Cuentas por cobrar.'
    };

    try {
      const result = await fetchRequest(dispatch, `${apiUrl}/receivable`, getHeaders(), messages, isNeedResponse);
      dispatch(setDataStore(FETCH_ACCOUNT_RECEIVABLE, Array.isArray(result) ? result : []));
    } catch (error) {
      dispatch(errorDataStore(error));
    }
  };
};