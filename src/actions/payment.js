import { useCallback, createContext, useContext } from 'react';
import { ADD_PAY, EDIT_PAY, DELETE_PAY, FETCH_PAY, EDIT_ORDER_PAY } from './actionsTypes';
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

// Hook personalizado para las acciones de pagos
export const usePaymentActions = () => {
  const accessToken = useAccessToken();
  
  const apiUrl = `${ConfigSite.SERVICE_URL}/payments`;
  
  const getHeaderRequest = useCallback(() => ({
    headers: { "Authorization": `Bearer ${accessToken}` }
  }), [accessToken]);

  const create = useCallback((item) => {
    const messages = {
      success: 'Pago ha sido creado satisfactoriamente!',
      error: 'Ocurrió un error al crear Pago.'
    };

    return async (dispatch) => {
      try {
        const result = await postRequest(dispatch, apiUrl, item, getHeaderRequest(), messages);
        dispatch(setDataStore(ADD_PAY, { ...result }));
        
        if (result?.order) {
          dispatch(setDataStore(EDIT_ORDER_PAY, {
            id: result.order.id, 
            pay: result.amount
          }));
        }
        
        return result;
      } catch (error) {
        dispatch(errorDataStore(error));
        throw error;
      }
    };
  }, [apiUrl, getHeaderRequest]);

  const edit = useCallback((item) => {
    const messages = {
      success: 'Pago ha sido actualizado satisfactoriamente!',
      error: 'Ocurrió un error al actualizar Pago.'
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
        dispatch(setDataStore(EDIT_PAY, result));
        return result;
      } catch (error) {
        dispatch(errorDataStore(error));
        throw error;
      }
    };
  }, [apiUrl, getHeaderRequest]);

  const remove = useCallback((id) => {
    const messages = {
      success: 'Pago eliminado satisfactoriamente!',
      error: 'Ocurrió un error al eliminar Pago.'
    };

    return async (dispatch) => {
      try {
        const result = await deleteRequest(
          dispatch, 
          `${apiUrl}/${id}`, 
          getHeaderRequest(), 
          messages
        );
        dispatch(setDataStore(DELETE_PAY, { id }));
        return result;
      } catch (error) {
        dispatch(errorDataStore(error));
        throw error;
      }
    };
  }, [apiUrl, getHeaderRequest]);

  const fetchAll = useCallback((isNeedResponse = false) => {
    return async (dispatch) => {
      const messages = {
        success: 'Pagos listados',
        error: 'Ocurrió un error al listar Pagos.'
      };

      try {
        const result = await fetchRequest(
          dispatch, 
          `${apiUrl}/`, 
          getHeaderRequest(), 
          messages, 
          isNeedResponse
        );
        dispatch(setDataStore(FETCH_PAY, Array.isArray(result) ? result : []));
        return result;
      } catch (error) {
        dispatch(errorDataStore(error));
        throw error;
      }
    };
  }, [apiUrl, getHeaderRequest]);

  const fetchAllPaymentsByOrder = useCallback((id, isNeedResponse = false) => {
    return async (dispatch) => {
      const messages = {
        success: 'Pagos por pedido listados',
        error: 'Ocurrió un error al listar Pagos.'
      };

      try {
        const result = await fetchRequest(
          dispatch, 
          `${apiUrl}/orders/${id}`, 
          getHeaderRequest(), 
          messages, 
          isNeedResponse
        );
        dispatch(setDataStore(FETCH_PAY, Array.isArray(result) ? result : []));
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
    fetchAll,
    fetchAllPaymentsByOrder
  };
};

// Exportaciones del contexto y hooks
export { AuthContext, useAuthContext, useAccessToken };

// Exportaciones individuales para compatibilidad con código existente
export const create = (item) => {
  console.warn('Función create obsoleta. Usa usePaymentActions hook en su lugar.');
};

export const edit = (item) => {
  console.warn('Función edit obsoleta. Usa usePaymentActions hook en su lugar.');
};

export const remove = (id) => {
  console.warn('Función remove obsoleta. Usa usePaymentActions hook en su lugar.');
};

export const fetchAll = (isNeedResponse) => {
  console.warn('Función fetchAll obsoleta. Usa usePaymentActions hook en su lugar.');
};

export const fetchAllPaymentsByOrder = (id, isNeedResponse) => {
  console.warn('Función fetchAllPaymentsByOrder obsoleta. Usa usePaymentActions hook en su lugar.');
};