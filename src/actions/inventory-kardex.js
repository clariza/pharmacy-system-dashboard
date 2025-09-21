import { FETCH_KARDEX } from './actionsTypes';
import { fetchRequest, setDataStore, errorDataStore } from './request';
import { useDispatch } from 'react-redux';
import ConfigSite from './../configSite';

// Función helper para obtener el token de forma segura
const getAccessToken = () => {
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage.getItem('accessToken');
  }
  return null;
};

const apiUrl = `${ConfigSite.SERVICE_URL}/inventory/kardex`;

// Helper para crear headers con token actualizado
const getAuthHeaders = () => {
  const token = getAccessToken();
  return token ? { headers: { "Authorization": `Bearer ${token}` } } : { headers: {} };
};

// Action creator modernizado para React 19
export const fetchAll = (startDate, endDate, productId, isNeedResponse = false) => {
  const messages = {
    success: 'Kardex listado',
    error: 'Ocurrió un error al obtener kardex.'
  };
  
  return async (dispatch) => {
    try {
      const { kardex } = await fetchRequest(
        dispatch, 
        `${apiUrl}/${startDate}/${endDate}/${productId}`, 
        getAuthHeaders(), 
        messages, 
        isNeedResponse
      );
      dispatch(setDataStore(FETCH_KARDEX, kardex));
      return kardex;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Función helper para validar parámetros de fecha y producto
export const fetchKardexWithValidation = (startDate, endDate, productId, isNeedResponse = false) => {
  return async (dispatch) => {
    // Validación básica de parámetros
    if (!startDate || !endDate || !productId) {
      const error = new Error('Los parámetros startDate, endDate y productId son requeridos');
      dispatch(errorDataStore(error));
      throw error;
    }

    // Validar formato de fecha (básico)
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(startDate) || !dateRegex.test(endDate)) {
      const error = new Error('Las fechas deben tener el formato YYYY-MM-DD');
      dispatch(errorDataStore(error));
      throw error;
    }

    return dispatch(fetchAll(startDate, endDate, productId, isNeedResponse));
  };
};

// Hook personalizado para usar con React 19
export const useKardexActions = () => {
  const dispatch = useDispatch();
  
  return {
    fetchKardex: (startDate, endDate, productId, isNeedResponse) => 
      dispatch(fetchAll(startDate, endDate, productId, isNeedResponse)),
    fetchKardexWithValidation: (startDate, endDate, productId, isNeedResponse) => 
      dispatch(fetchKardexWithValidation(startDate, endDate, productId, isNeedResponse))
  };
};

// Versión con RTK Query (alternativa moderna)
/*
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const kardexApi = createApi({
  reducerPath: 'kardexApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${ConfigSite.SERVICE_URL}/inventory/kardex`,
    prepareHeaders: (headers) => {
      const token = getAccessToken();
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Kardex'],
  endpoints: (builder) => ({
    getKardex: builder.query({
      query: ({ startDate, endDate, productId }) => `/${startDate}/${endDate}/${productId}`,
      transformResponse: (response) => response.kardex,
      providesTags: (result, error, { productId }) => [
        { type: 'Kardex', id: productId }
      ],
    }),
  }),
});

export const {
  useGetKardexQuery,
  useLazyGetKardexQuery,
} = kardexApi;

// Hook personalizado que combina la query con validación
export const useKardexWithValidation = () => {
  const [getKardex, { data, error, isLoading }] = useLazyGetKardexQuery();

  const fetchKardexWithValidation = (startDate, endDate, productId) => {
    // Validación básica
    if (!startDate || !endDate || !productId) {
      throw new Error('Los parámetros startDate, endDate y productId son requeridos');
    }

    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(startDate) || !dateRegex.test(endDate)) {
      throw new Error('Las fechas deben tener el formato YYYY-MM-DD');
    }

    return getKardex({ startDate, endDate, productId });
  };

  return {
    fetchKardexWithValidation,
    data,
    error,
    isLoading
  };
};
*/