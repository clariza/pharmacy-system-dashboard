import { useCallback, createContext, useContext } from 'react';
import { UPDATE_PROFILE, FETCH_PROFILE } from './actionsTypes';
import { patchRequest, fetchRequest, setDataStore, errorDataStore } from './request';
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

// Hook personalizado para las acciones de perfil
export const useProfileActions = () => {
  const accessToken = useAccessToken();
  
  const apiUrl = `${ConfigSite.SERVICE_URL}/profile`;
  
  const getHeaderRequest = useCallback(() => ({
    headers: { "Authorization": `Bearer ${accessToken}` }
  }), [accessToken]);

  const updateProfile = useCallback((item) => {
    const messages = {
      success: 'Perfil actualizado satisfactoriamente!',
      error: 'Ocurrió un error al actualizar el Perfil.'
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
        dispatch(setDataStore(UPDATE_PROFILE, result));
        return result;
      } catch (error) {
        dispatch(errorDataStore(error));
        throw error;
      }
    };
  }, [apiUrl, getHeaderRequest]);

  const fetchProfile = useCallback((isNeedResponse = false) => {
    return async (dispatch) => {
      const messages = {
        success: 'Perfil listado',
        error: 'Ocurrió un error al listar el Perfil.'
      };

      try {
        const result = await fetchRequest(
          dispatch, 
          `${apiUrl}/`, 
          getHeaderRequest(), 
          messages, 
          isNeedResponse
        );
        dispatch(setDataStore(FETCH_PROFILE, Array.isArray(result) ? result : []));
        return result;
      } catch (error) {
        dispatch(errorDataStore(error));
        throw error;
      }
    };
  }, [apiUrl, getHeaderRequest]);

  return {
    updateProfile,
    fetchProfile
  };
};

// Exportaciones del contexto y hooks
export { AuthContext, useAuthContext, useAccessToken };

// Exportaciones individuales para compatibilidad con código existente
export const updateProfile = (item) => {
  console.warn('Función updateProfile obsoleta. Usa useProfileActions hook en su lugar.');
};

export const fetchProfile = (isNeedResponse) => {
  console.warn('Función fetchProfile obsoleta. Usa useProfileActions hook en su lugar.');
};