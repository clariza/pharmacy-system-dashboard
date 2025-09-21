import { useCallback, createContext, useContext } from 'react';
import { ADD_RESOURCE, EDIT_RESOURCE, DELETE_RESOURCE, FETCH_RESOURCE } from './actionsTypes';
import { postRequest, patchRequest, deleteRequest, fetchRequest, setDataStore, errorDataStore } from './request';
import ConfigSite from './../configSite';

// Contexto de autenticación
const AuthContext = createContext(null);

// Hook para usar el contexto de autenticación
const useAuthContext = () => {
  return useContext(AuthContext);
};

// Hook personalizado para obtener el token de acceso
const useAccessToken = () => {
  // En lugar de localStorage, usar un contexto o estado global
  const token = useAuthContext()?.accessToken || null;
  return token;
};

// Hook personalizado para las acciones de recursos
export const useResourceActions = () => {
  const accessToken = useAccessToken();
  
  const apiUrl = `${ConfigSite.SERVICE_URL}/resources`;
  
  const getHeaderRequest = useCallback(() => ({
    headers: { "Authorization": `Bearer ${accessToken}` }
  }), [accessToken]);

  const create = useCallback((item) => {
    const messages = {
      success: 'Recurso ha sido creado satisfactoriamente!',
      error: 'Ocurrió un error al crear el recurso.'
    };

    return async (dispatch) => {
      try {
        const { resource } = await postRequest(
          dispatch, 
          apiUrl, 
          item, 
          getHeaderRequest(), 
          messages
        );
        dispatch(setDataStore(ADD_RESOURCE, { ...resource }));
        return resource;
      } catch (error) {
        dispatch(errorDataStore(error));
        throw error;
      }
    };
  }, [apiUrl, getHeaderRequest]);

  const edit = useCallback((item) => {
    const messages = {
      success: 'Recurso ha sido actualizado satisfactoriamente!',
      error: 'Ocurrió un error al actualizar el recurso.'
    };

    return async (dispatch) => {
      try {
        const { resource } = await patchRequest(
          dispatch, 
          `${apiUrl}/${item.id}`, 
          item, 
          getHeaderRequest(), 
          messages
        );
        dispatch(setDataStore(EDIT_RESOURCE, resource));
        return resource;
      } catch (error) {
        dispatch(errorDataStore(error));
        throw error;
      }
    };
  }, [apiUrl, getHeaderRequest]);

  const remove = useCallback((id) => {
    const messages = {
      success: 'Recurso eliminado satisfactoriamente!',
      error: 'Ocurrió un error al eliminar el recurso.'
    };

    return async (dispatch) => {
      try {
        const result = await deleteRequest(
          dispatch, 
          `${apiUrl}/${id}`, 
          getHeaderRequest(), 
          messages
        );
        dispatch(setDataStore(DELETE_RESOURCE, { id }));
        return { id };
      } catch (error) {
        dispatch(errorDataStore(error));
        throw error;
      }
    };
  }, [apiUrl, getHeaderRequest]);

  const fetchAll = useCallback((isNeedResponse = false) => {
    return async (dispatch) => {
      const messages = {
        success: 'Recursos listados',
        error: 'Ocurrió un error al listar los recursos.'
      };

      try {
        const { resources } = await fetchRequest(
          dispatch, 
          `${apiUrl}/`, 
          getHeaderRequest(), 
          messages, 
          isNeedResponse
        );
        dispatch(setDataStore(FETCH_RESOURCE, resources || []));
        return resources;
      } catch (error) {
        dispatch(errorDataStore(error));
        throw error;
      }
    };
  }, [apiUrl, getHeaderRequest]);

  return {
    create,
    edit,
    remove,
    fetchAll
  };
};

// Exportaciones del contexto y hooks
export { AuthContext, useAuthContext, useAccessToken };

// Exportaciones individuales para compatibilidad con código existente
export const create = (item) => {
  console.warn('Función create obsoleta. Usa useResourceActions hook en su lugar.');
};

export const edit = (item) => {
  console.warn('Función edit obsoleta. Usa useResourceActions hook en su lugar.');
};

export const remove = (id) => {
  console.warn('Función remove obsoleta. Usa useResourceActions hook en su lugar.');
};

export const fetchAll = (isNeedResponse) => {
  console.warn('Función fetchAll obsoleta. Usa useResourceActions hook en su lugar.');
};