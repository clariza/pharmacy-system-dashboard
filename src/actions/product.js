import { ADD_PRODUCT, EDIT_PRODUCT, DELETE_PRODUCT, FETCH_PRODUCT } from './actionsTypes';
import { postRequest, patchRequest, deleteRequest, fetchRequest, setDataStore, errorDataStore } from './request';
import ConfigSite from './../configSite';

// Acciones tradicionales de Redux (sin hooks)
export const create = (item) => {
  return async (dispatch, getState) => {
    const accessToken = getState().auth?.accessToken || localStorage.getItem('accessToken');
    const apiUrl = `${ConfigSite.SERVICE_URL}/products`;
    
    const messages = {
      success: 'Producto ha sido creado satisfactoriamente!',
      error: 'Ocurrió un error al crear Producto.'
    };

    try {
      const headers = { 
        headers: { "Authorization": `Bearer ${accessToken}` } 
      };
      
      const { product } = await postRequest(
        dispatch, 
        apiUrl, 
        item, 
        headers, 
        messages
      );
      dispatch(setDataStore(ADD_PRODUCT, { ...product }));
      return product;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const edit = (item) => {
  return async (dispatch, getState) => {
    const accessToken = getState().auth?.accessToken || localStorage.getItem('accessToken');
    const apiUrl = `${ConfigSite.SERVICE_URL}/products`;
    
    const messages = {
      success: 'Producto ha sido actualizado satisfactoriamente!',
      error: 'Ocurrió un error al actualizar Producto.'
    };

    try {
      const headers = { 
        headers: { "Authorization": `Bearer ${accessToken}` } 
      };
      
      const { product } = await patchRequest(
        dispatch, 
        `${apiUrl}/${item.id}`, 
        item, 
        headers, 
        messages
      );
      dispatch(setDataStore(EDIT_PRODUCT, product));
      return product;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const remove = (id) => {
  return async (dispatch, getState) => {
    const accessToken = getState().auth?.accessToken || localStorage.getItem('accessToken');
    const apiUrl = `${ConfigSite.SERVICE_URL}/products`;
    
    const messages = {
      success: 'Producto eliminado satisfactoriamente!',
      error: 'Ocurrió un error al eliminar Producto.'
    };

    try {
      const headers = { 
        headers: { "Authorization": `Bearer ${accessToken}` } 
      };
      
      await deleteRequest(
        dispatch, 
        `${apiUrl}/${id}`, 
        headers, 
        messages
      );
      dispatch(setDataStore(DELETE_PRODUCT, { id }));
      return { id };
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const fetchAll = (isNeedResponse = false) => {
  return async (dispatch, getState) => {
    const accessToken = getState().auth?.accessToken || localStorage.getItem('accessToken');
    const apiUrl = `${ConfigSite.SERVICE_URL}/products`;
    
    const messages = {
      success: 'Productos listados',
      error: 'Ocurrió un error al listar Productos.'
    };

    try {
      const headers = { 
        headers: { "Authorization": `Bearer ${accessToken}` } 
      };
      
      const { products } = await fetchRequest(
        dispatch, 
        `${apiUrl}/`, 
        headers, 
        messages, 
        isNeedResponse
      );
      dispatch(setDataStore(FETCH_PRODUCT, products || []));
      return products;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

