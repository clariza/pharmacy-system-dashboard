import { ADD_CATEGORY, EDIT_CATEGORY, DELETE_CATEGORY, FETCH_CATEGORY } from './actionsTypes';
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

const apiUrl = `${ConfigSite.SERVICE_URL}/categories`;

export const create = (item) => {
  const messages = {
    success: 'Categoría ha sido creada satisfactoriamente!',
    error: 'Ocurrió un error al crear Categoría.'
  };

  return async (dispatch) => {
    try {
      const { category } = await postRequest(dispatch, `${apiUrl}`, item, getHeaders(), messages);
      dispatch(setDataStore(ADD_CATEGORY, { ...category }));
    } catch(error) {
      dispatch(errorDataStore(error));
    }
  };
};

export const edit = (item) => {
  const messages = {
    success: 'Categoría ha sido actualizada satisfactoriamente!',
    error: 'Ocurrió un error al actualizar Categoría.'
  };

  return async (dispatch) => {
    try {
      const { category } = await patchRequest(dispatch, `${apiUrl}/${item.id}`, item, getHeaders(), messages);
      dispatch(setDataStore(EDIT_CATEGORY, category));
    } catch (error) {
      dispatch(errorDataStore(error));
    }
  };
};

export const remove = (id) => {
  const messages = {
    success: 'Categoría eliminada satisfactoriamente!',
    error: 'Ocurrió un error al eliminar Categoría.'
  };

  return async (dispatch) => {
    try {
      await deleteRequest(dispatch, `${apiUrl}/${id}`, getHeaders(), messages);
      dispatch(setDataStore(DELETE_CATEGORY, { id }));
    } catch (error) {
      dispatch(errorDataStore(error));
    }
  };
};

export const fetchAll = (isNeedResponse) => {
  return async (dispatch) => {
    const messages = {
      success: 'Categorías listadas',
      error: 'Ocurrió un error al listar Categorías.'
    };

    try {
      const { categories } = await fetchRequest(dispatch, `${apiUrl}/`, getHeaders(), messages, isNeedResponse);
      dispatch(setDataStore(FETCH_CATEGORY, categories));
    } catch(error) {
      dispatch(errorDataStore(error));
    }
  };
};