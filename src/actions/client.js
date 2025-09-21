import { ADD_CLIENT, EDIT_CLIENT, DELETE_CLIENT, FETCH_CLIENT } from './actionsTypes';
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

const apiUrl = `${ConfigSite.SERVICE_URL}/clients`;

export const create = (item) => {
  const messages = {
    success: 'Cliente ha sido creado satisfactoriamente!',
    error: 'Ocurrió un error al crear Cliente.'
  };

  return async (dispatch) => {
    try {
      const { client } = await postRequest(dispatch, `${apiUrl}`, item, getHeaders(), messages);
      dispatch(setDataStore(ADD_CLIENT, { ...client }));
    } catch(error) {
      dispatch(errorDataStore(error));
    }
  };
};

export const edit = (item, isNeedResponse) => {
  const messages = {
    success: 'Cliente ha sido actualizado satisfactoriamente!',
    error: 'Ocurrió un error al actualizar Cliente.'
  };

  return async (dispatch) => {
    try {
      const { client } = await patchRequest(dispatch, `${apiUrl}/${item.id}`, item, getHeaders(), messages, isNeedResponse);
      dispatch(setDataStore(EDIT_CLIENT, client));
    } catch(error) {
      dispatch(errorDataStore(error));
    }
  };
};

export const remove = (id) => {
  const messages = {
    success: 'Cliente eliminado satisfactoriamente!',
    error: 'Ocurrió un error al eliminar Cliente.'
  };

  return async (dispatch) => {
    try {
      await deleteRequest(dispatch, `${apiUrl}/${id}`, getHeaders(), messages);
      dispatch(setDataStore(DELETE_CLIENT, { id }));
    } catch(error) {
      dispatch(errorDataStore(error));
    }
  };
};

export const fetchAll = (isNeedResponse) => {
  return async (dispatch) => {
    const messages = {
      success: 'Clientes listados',
      error: 'Ocurrió un error al listar Clientes.'
    };

    try {
      const { clients } = await fetchRequest(dispatch, `${apiUrl}/`, getHeaders(), messages, isNeedResponse);
      dispatch(setDataStore(FETCH_CLIENT, clients));
    } catch (error) {
      dispatch(errorDataStore(error));
    }
  };
};