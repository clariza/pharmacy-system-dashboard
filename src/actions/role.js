import { ADD_ROLE, EDIT_ROLE, DELETE_ROLE, FETCH_ROLE } from './actionsTypes';
import { postRequest, patchRequest, deleteRequest, fetchRequest, setDataStore, errorDataStore } from './request';
import ConfigSite from './../configSite';

const ACCESS_TOKEN = localStorage.getItem('accessToken');
const apiUrl = `${ConfigSite.SERVICE_URL}/roles`;
const headerRequest = { headers: {"Authorization" : `Bearer ${ACCESS_TOKEN}`} };

export const create = (item) => async (dispatch) => {
  const messages = {
    success: 'Rol ha sido creado satisfactoriamente!',
    error: 'Ocurrió un error al crear el rol.'
  };

  try {
    const { role } = await postRequest(dispatch, `${apiUrl}`, item, headerRequest, messages);
    dispatch(setDataStore(ADD_ROLE, { ...role }));
  } catch (error) {
    dispatch(errorDataStore(error));
  }
};

export const edit = (item) => async (dispatch) => {
  const messages = {
    success: 'Rol ha sido actualizado satisfactoriamente!',
    error: 'Ocurrió un error al actualizar el rol.'
  };

  try {
    const { role } = await patchRequest(dispatch, `${apiUrl}/${item.id}`, item, headerRequest, messages);
    dispatch(setDataStore(EDIT_ROLE, role));
  } catch (error) {
    dispatch(errorDataStore(error));
  }
};

export const remove = (id) => async (dispatch) => {
  const messages = {
    success: 'Rol eliminado satisfactoriamente!',
    error: 'Ocurrió un error al eliminar el rol.'
  };

  try {
    await deleteRequest(dispatch, `${apiUrl}/${id}`, headerRequest, messages);
    dispatch(setDataStore(DELETE_ROLE, { id }));
  } catch (error) {
    dispatch(errorDataStore(error));
  }
};

export const fetchAll = (isNeedResponse) => async (dispatch) => {
  const messages = {
    success: 'Roles listados',
    error: 'Ocurrió un error al listar los roles.'
  };

  try {
    const { roles } = await fetchRequest(dispatch, `${apiUrl}/`, headerRequest, messages, isNeedResponse);
    dispatch(setDataStore(FETCH_ROLE, roles || []));
  } catch (error) {
    dispatch(errorDataStore(error));
  }
};