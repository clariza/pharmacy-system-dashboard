import { postRequest, patchRequest, deleteRequest, fetchRequest, setDataStore, errorDataStore } from './request';
import { ADD_USER, FETCH_USER, EDIT_USER, DELETE_USER } from './actionsTypes';
import ConfigSite from './../configSite';

const ACCESS_TOKEN = localStorage.getItem('accessToken');
const apiUrl = `${ConfigSite.SERVICE_URL}/users`;
const headerRequest = { headers: {"Authorization" : `Bearer ${ACCESS_TOKEN}`} };

export const fetchAll = (isNeedResponse) => {
  return async (dispatch) => {
    const messages = {
      success: 'Usuarios listados',
      error: 'Ocurrió un error al listar usuarios.'
    };

    try {
      const { users } = await fetchRequest(dispatch, `${apiUrl}/`, headerRequest, messages, isNeedResponse);
      dispatch(setDataStore(FETCH_USER, users));
    } catch(error) {
      dispatch(errorDataStore(error));
    }
  };
};

export const create = (item) => async (dispatch) => {
  const messages = {
    success: 'Usuario ha sido creado satisfactoriamente!',
    error: 'Ocurrió un error al crear usuario.'
  };

  try {
    const { user } = await postRequest(dispatch, `${apiUrl}`, item, headerRequest, messages);
    dispatch(setDataStore(ADD_USER, Object.assign({}, user)));
  } catch (error) {
    dispatch(errorDataStore(error));
  }
};

export const edit = (item) => async (dispatch) => {
  const messages = {
    success: 'Usuario ha sido actualizado satisfactoriamente!',
    error: 'Ocurrió un error al actualizar usuario.'
  };

  try {
    const { user } = await patchRequest(dispatch, `${apiUrl}/${item.id}`, item, headerRequest, messages);
    dispatch(setDataStore(EDIT_USER, user));
  } catch (error) {
    dispatch(errorDataStore(error));
  }
};

export const remove = (id) => async (dispatch) => {
  const messages = {
    success: 'Usuario eliminado satisfactoriamente!',
    error: 'Ocurrió un error al eliminar usuario.'
  };

  try {
    await deleteRequest(dispatch, `${apiUrl}/${id}`, headerRequest, messages);
    dispatch(setDataStore(DELETE_USER, { id }));
  } catch(error) {
    dispatch(errorDataStore(error));
  }
};