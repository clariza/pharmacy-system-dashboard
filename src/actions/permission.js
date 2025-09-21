import { useCallback, createContext, useContext } from 'react';
import { ADD_PERMISSION, EDIT_PERMISSION, DELETE_PERMISSION, FETCH_PERMISSION } from './actionsTypes';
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

// Hook personalizado para las acciones de permisos
export const usePermissionActions = () => {
  const accessToken = useAccessToken();
  
  const apiUrl = `${ConfigSite.SERVICE_URL}/roles/resources`;
  
  const getHeaderRequest = useCallback(() => ({
    headers: { "Authorization": `Bearer ${accessToken}` }
  }), [accessToken]);

  const create = useCallback((item) => {
    const messages = {
      success: 'Permiso ha sido creado satisfactoriamente!',
      error: 'Ocurrió un error al crear Permiso.'
    };

    return async (dispatch) => {
      try {
        const { permision } = await postRequest(
          dispatch, 
          apiUrl, 
          item, 
          getHeaderRequest(), 
          messages
        );
        dispatch(setDataStore(ADD_PERMISSION, { ...permision }));
        return permision;
      } catch (error) {
        dispatch(errorDataStore(error));
        throw error;
      }
    };
  }, [apiUrl, getHeaderRequest]);

  const edit = useCallback((item) => {
    const messages = {
      success: 'Permiso ha sido actualizado satisfactoriamente!',
      error: 'Ocurrió un error al actualizar Permiso.'
    };

    return async (dispatch) => {
      try {
        const { permision } = await patchRequest(
          dispatch, 
          `${apiUrl}/${item.idRoleResource}`, 
          item, 
          getHeaderRequest(), 
          messages
        );
        dispatch(setDataStore(EDIT_PERMISSION, permision));
        return permision;
      } catch (error) {
        dispatch(errorDataStore(error));
        throw error;
      }
    };
  }, [apiUrl, getHeaderRequest]);

  const remove = useCallback((id) => {
    const messages = {
      success: 'Permiso eliminado satisfactoriamente!',
      error: 'Ocurrió un error al eliminar Permiso.'
    };

    return async (dispatch) => {
      try {
        await deleteRequest(
          dispatch, 
          `${apiUrl}/${id}`, 
          getHeaderRequest(), 
          messages
        );
        dispatch(setDataStore(DELETE_PERMISSION, { id }));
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
        success: 'Permisos listados',
        error: 'Ocurrió un error al listar Permisos.'
      };

      try {
        const { permissions } = await fetchRequest(
          dispatch, 
          `${apiUrl}/`, 
          getHeaderRequest(), 
          messages, 
          isNeedResponse
        );
        dispatch(setDataStore(FETCH_PERMISSION, permissions || []));
        return permissions;
      } catch (error) {
        dispatch(errorDataStore(error));
        throw error;
      }
    };
  }, [apiUrl, getHeaderRequest]);

  const getResourcesByRole = useCallback((idRole, isNeedResponse = false) => {
    return async (dispatch) => {
      const messages = {
        success: 'Permisos listados por rol',
        error: 'Ocurrió un error al listar permisos por rol.'
      };

      try {
        const { permissions } = await fetchRequest(
          dispatch, 
          `${apiUrl}/${idRole}`, 
          getHeaderRequest(), 
          messages, 
          isNeedResponse
        );
        dispatch(setDataStore(FETCH_PERMISSION, permissions || []));
        return permissions;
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
    getResourcesByRole
  };
};

// Exportaciones del contexto y hooks
export { AuthContext, useAuthContext, useAccessToken };

// Exportaciones individuales para compatibilidad con código existente
export const create = (item) => {
  console.warn('Función create obsoleta. Usa usePermissionActions hook en su lugar.');
};

export const edit = (item) => {
  console.warn('Función edit obsoleta. Usa usePermissionActions hook en su lugar.');
};

export const remove = (id) => {
  console.warn('Función remove obsoleta. Usa usePermissionActions hook en su lugar.');
};

export const fetchAll = (isNeedResponse) => {
  console.warn('Función fetchAll obsoleta. Usa usePermissionActions hook en su lugar.');
};

export const getResourcesByRole = (idRole, isNeedResponse) => {
  console.warn('Función getResourcesByRole obsoleta. Usa usePermissionActions hook en su lugar.');
};