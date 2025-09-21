import { useCallback, createContext, useContext } from 'react';
import { ADD_REASON, EDIT_REASON, DELETE_REASON, FETCH_REASON } from './actionsTypes';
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

// Hook personalizado para las acciones de razones
export const useReasonActions = () => {
  const accessToken = useAccessToken();
  
  const apiUrl = `${ConfigSite.SERVICE_URL}/reasons`;
  
  const getHeaderRequest = useCallback(() => ({
    headers: { "Authorization": `Bearer ${accessToken}` }
  }), [accessToken]);

  const create = useCallback((item) => {
    const messages = {
      success: 'Razón ha sido creada satisfactoriamente!',
      error: 'Ocurrió un error al crear la razón.'
    };

    return async (dispatch) => {
      try {
        const result = await postRequest(
          dispatch, 
          apiUrl, 
          item, 
          getHeaderRequest(), 
          messages
        );
        dispatch(setDataStore(ADD_REASON, { ...result }));
        return result;
      } catch (error) {
        dispatch(errorDataStore(error));
        throw error;
      }
    };
  }, [apiUrl, getHeaderRequest]);

  const edit = useCallback((item) => {
    const messages = {
      success: 'Razón ha sido actualizada satisfactoriamente!',
      error: 'Ocurrió un error al actualizar la razón.'
    };

    return async (dispatch) => {
      try {
        const result = await patchRequest(
          dispatch, 
          `${apiUrl}/${item.id}`, 
          item, 
          getHeaderRequest(), 
          messages
        );
        dispatch(setDataStore(EDIT_REASON, result));
        return result;
      } catch (error) {
        dispatch(errorDataStore(error));
        throw error;
      }
    };
  }, [apiUrl, getHeaderRequest]);

  const remove = useCallback((id) => {
    const messages = {
      success: 'Razón eliminada satisfactoriamente!',
      error: 'Ocurrió un error al eliminar la razón.'
    };

    return async (dispatch) => {
      try {
        const result = await deleteRequest(
          dispatch, 
          `${apiUrl}/${id}`, 
          getHeaderRequest(), 
          messages
        );
        dispatch(setDataStore(DELETE_REASON, { id }));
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
        success: 'Razones listadas',
        error: 'Ocurrió un error al listar las razones.'
      };

      try {
        const result = await fetchRequest(
          dispatch, 
          `${apiUrl}/`, 
          getHeaderRequest(), 
          messages, 
          isNeedResponse
        );
        dispatch(setDataStore(FETCH_REASON, Array.isArray(result) ? result : []));
        return result;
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
  console.warn('Función create obsoleta. Usa useReasonActions hook en su lugar.');
};

export const edit = (item) => {
  console.warn('Función edit obsoleta. Usa useReasonActions hook en su lugar.');
};

export const remove = (id) => {
  console.warn('Función remove obsoleta. Usa useReasonActions hook en su lugar.');
};

export const fetchAll = (isNeedResponse) => {
  console.warn('Función fetchAll obsoleta. Usa useReasonActions hook en su lugar.');
};