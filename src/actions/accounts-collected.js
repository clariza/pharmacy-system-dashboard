import { ADD_ACCOUNT_COLLECTED, EDIT_ACCOUNT_COLLECTED, DELETE_ACCOUNT_COLLECTED, FETCH_ACCOUNT_COLLECTED } from './actionsTypes';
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
    success: 'Cuenta cobrada ha sido creado satisfactoriamente!',
    error: 'Ocurrio un error al crear cuenta cobrada.'
  };

  return async (dispatch) => {
    try {
      const result = await postRequest(dispatch, `${apiUrl}`, item, getHeaders(), messages);
      dispatch(setDataStore(ADD_ACCOUNT_COLLECTED, { ...result }));
    } catch (error) {
      dispatch(errorDataStore(error));
    }
  };
};

export const edit = (item) => {
  const messages = {
    success: 'Cuenta cobrada ha sido actualizado satisfactoriamente!',
    error: 'Ocurrio un error al actualizar Cuenta cobrada.'
  };

  return async (dispatch) => {
    try {
      const result = await patchRequest(dispatch, `${apiUrl}/${item.id}`, item, getHeaders(), messages);
      dispatch(setDataStore(EDIT_ACCOUNT_COLLECTED, result));
    } catch (error) {
      dispatch(errorDataStore(error));
    }
  };
};

export const remove = (id) => {
  const messages = {
    success: 'Cuenta cobrada eliminada satisfactoriamente!',
    error: 'Ocurrio un error al eliminar Cuenta cobrada.'
  };

  return async (dispatch) => {
    try {
      await deleteRequest(dispatch, `${apiUrl}/${id}`, getHeaders(), messages);
      dispatch(setDataStore(DELETE_ACCOUNT_COLLECTED, { id }));
    } catch (error) {
      dispatch(errorDataStore(error));
    }
  };
};

export const fetchAll = (isNeedResponse) => {
  return async (dispatch) => {
    const messages = {
      success: 'Cuenta cobradas listadas',
      error: 'Ocurrio un error al listar Cuentas cobradas.'
    };

    try {
      const result = await fetchRequest(dispatch, `${apiUrl}/collected`, getHeaders(), messages, isNeedResponse);
      dispatch(setDataStore(FETCH_ACCOUNT_COLLECTED, Array.isArray(result) ? result : []));
    } catch (error) {
      dispatch(errorDataStore(error));
    }
  };
};