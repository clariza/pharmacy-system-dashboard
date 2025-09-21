import { ADD_INCOME, EDIT_INCOME, DELETE_INCOME, FETCH_INCOME } from './actionsTypes';
import { postRequest, patchRequest, deleteRequest, fetchRequest, setDataStore, errorDataStore } from './request';

import ConfigSite from './../configSite';

const ACCESS_TOKEN = localStorage.getItem('accessToken')
const apiUrl = `${ConfigSite.SERVICE_URL}/accountingRecords`;
const headerRequest = { headers: {"Authorization" : `Bearer ${ACCESS_TOKEN}`} };

export const create = (item) => {
  let messages = {
    success: 'Ingreso ha sido creado satisfactoriamente!',
    error: 'Ocurrio un error al crear Ingreso.'
  };

  return (dispatch) => {
    postRequest(dispatch, `${apiUrl}`, item, headerRequest, messages)
      .then(result => dispatch(setDataStore(ADD_INCOME, Object.assign({}, result))))
      .catch(error => dispatch(errorDataStore(error)));
  }
};

export const edit = (item) => {
  let messages = {
    success: 'Ingreso ha sido actulizado satisfactoriamente!',
    error: 'Ocurrio un error al actualizar Ingreso.'
  };

  return (dispatch) => {
    patchRequest(dispatch, `${apiUrl}/${item.id}`, item, headerRequest, messages)
      .then(result => dispatch(setDataStore(EDIT_INCOME, result)))
      .catch(error => dispatch(errorDataStore(error)));
  };
};

export const remove = id => {
  let messages = {
    success: 'Ingreso eliminado satisfactoriamente!',
    error: 'Ocurrio un error al eliminar Ingreso.'
  };

  return (dispatch) => {
    deleteRequest(dispatch, `${apiUrl}/${id}`, headerRequest, messages)
      .then(result => dispatch(setDataStore(DELETE_INCOME, { id })))
      .catch(error => dispatch(errorDataStore(error)));
  };
};

export const fetchAll = (isNeedResponse) => {
  return (dispatch) => {
    let messages = {
      success: 'Ingresos listados',
      error: 'Ocurrio un error al listar Ingresos.'
    };

    fetchRequest(dispatch, `${apiUrl}/incomes`, headerRequest, messages, isNeedResponse)
      .then(result => dispatch(setDataStore(FETCH_INCOME, Array.isArray(result) ? result : [])))
      .catch(error => dispatch(errorDataStore(error)));
  };
};

