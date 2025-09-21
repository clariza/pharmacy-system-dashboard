import { ADD_PROVIDER, EDIT_PROVIDER, DELETE_PROVIDER, FETCH_PROVIDER, ERROR_PROVIDER } from './actionsTypes';
import { postRequest, patchRequest, deleteRequest, fetchRequest, setDataStore, errorDataStore } from './request';
import ConfigSite from './../configSite';

// Acciones tradicionales de Redux (sin hooks)
export const create = (item) => {
  return async (dispatch, getState) => {
    // Verificación segura del estado
    const state = getState();
    const accessToken = state?.auth?.accessToken || localStorage.getItem('accessToken');
    const apiUrl = `${ConfigSite.SERVICE_URL}/providers`;
    
    const messages = {
      success: 'Proveedor ha sido creado satisfactoriamente!',
      error: 'Ocurrió un error al crear proveedor.'
    };

    try {
      const headers = { 
        headers: { "Authorization": `Bearer ${accessToken}` } 
      };
      
      const response = await postRequest(
        dispatch, 
        apiUrl, 
        item, 
        headers, 
        messages
      );
      
      // Verificación segura de la respuesta
      const provider = response?.provider || response;
      dispatch(setDataStore(ADD_PROVIDER, { ...provider }));
      return provider;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const edit = (item) => {
  return async (dispatch, getState) => {
    // Verificación segura del estado
    const state = getState();
    const accessToken = state?.auth?.accessToken || localStorage.getItem('accessToken');
    const apiUrl = `${ConfigSite.SERVICE_URL}/providers`;
    
    const messages = {
      success: 'Proveedor ha sido actualizado satisfactoriamente!',
      error: 'Ocurrió un error al actualizar proveedor.'
    };

    try {
      const headers = { 
        headers: { "Authorization": `Bearer ${accessToken}` } 
      };
      
      const response = await patchRequest(
        dispatch, 
        `${apiUrl}/${item.id}`, 
        item, 
        headers, 
        messages
      );
      
      // Verificación segura de la respuesta
      const provider = response?.provider || response;
      dispatch(setDataStore(EDIT_PROVIDER, provider));
      return provider;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const remove = (id) => {
  return async (dispatch, getState) => {
    // Verificación segura del estado
    const state = getState();
    const accessToken = state?.auth?.accessToken || localStorage.getItem('accessToken');
    const apiUrl = `${ConfigSite.SERVICE_URL}/providers`;
    
    const messages = {
      success: 'Proveedor eliminado satisfactoriamente!',
      error: 'Ocurrió un error al eliminar proveedor.'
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
      dispatch(setDataStore(DELETE_PROVIDER, { id }));
      return { id };
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const fetchAll = (isNeedResponse = false) => {
  return async (dispatch, getState) => {
    // Verificación segura del estado
    const state = getState();
    const accessToken = state?.auth?.accessToken || localStorage.getItem('accessToken');
    const apiUrl = `${ConfigSite.SERVICE_URL}/providers`;
    
    const messages = {
      success: 'Proveedores listados',
      error: 'Ocurrió un error al listar proveedores.'
    };

    try {
      const headers = { 
        headers: { "Authorization": `Bearer ${accessToken}` } 
      };
      
      // Verificación segura de la respuesta y desestructuración
      const response = await fetchRequest(
        dispatch, 
        `${apiUrl}/`, 
        headers, 
        messages, 
        isNeedResponse
      );
      
      // Verificación segura de la propiedad providers
      const providers = response?.providers || [];
      dispatch(setDataStore(FETCH_PROVIDER, providers));
      return providers;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};