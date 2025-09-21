import { ADD_DELIVERY_ORDER, EDIT_DELIVERY_ORDER, DELETE_DELIVERY_ORDER, FETCH_DELIVERY_ORDER } from './actionsTypes';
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

const apiUrl = `${ConfigSite.SERVICE_URL}/deliveryOrders`;

export const create = (item) => {
  const messages = {
    success: 'Entrega ha sido creada satisfactoriamente!',
    error: 'Ocurrió un error al crear Entrega.'
  };

  return async (dispatch) => {
    try {
      const result = await postRequest(dispatch, `${apiUrl}`, item, getHeaders(), messages);
      dispatch(setDataStore(ADD_DELIVERY_ORDER, { ...result }));
    } catch(error) {
      dispatch(errorDataStore(error));
    }
  };
};

export const edit = (item) => {
  const messages = {
    success: 'Entrega ha sido actualizada satisfactoriamente!',
    error: 'Ocurrió un error al actualizar Entrega.'
  };

  return async (dispatch) => {
    try {
      const result = await patchRequest(dispatch, `${apiUrl}/${item.id}`, item, getHeaders(), messages);
      dispatch(setDataStore(EDIT_DELIVERY_ORDER, result));
    } catch(error) {
      dispatch(errorDataStore(error));
    }
  };
};

export const remove = (id) => {
  const messages = {
    success: 'Entrega eliminada satisfactoriamente!',
    error: 'Ocurrió un error al eliminar Entrega.'
  };

  return async (dispatch) => {
    try {
      await deleteRequest(dispatch, `${apiUrl}/${id}`, getHeaders(), messages);
      dispatch(setDataStore(DELETE_DELIVERY_ORDER, { id }));
    } catch(error) {
      dispatch(errorDataStore(error));
    }
  };
};

export const fetchAllByOrder = (id, isNeedResponse) => {
  return async (dispatch) => {
    const messages = {
      success: 'Entregas listadas',
      error: 'Ocurrió un error al listar Entregas.'
    };

    try {
      const result = await fetchRequest(dispatch, `${apiUrl}/order/${id}`, getHeaders(), messages, isNeedResponse);
      dispatch(setDataStore(FETCH_DELIVERY_ORDER, Array.isArray(result) ? result : []));
    } catch(error) {
      dispatch(errorDataStore(error));
    }
  };
};