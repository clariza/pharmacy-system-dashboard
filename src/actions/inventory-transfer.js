import { FETCH_TRANSFERS } from './actionsTypes';
import { fetchRequest, postRequest, errorDataStore, setDataStore } from './request';
import { useDispatch } from 'react-redux';
import ConfigSite from './../configSite';

// Función helper para obtener el token de forma segura
const getAccessToken = () => {
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage.getItem('accessToken');
  }
  return null;
};

const apiUrl = `${ConfigSite.SERVICE_URL}/inventory/transfer`;

// Helper para crear headers con token actualizado
const getAuthHeaders = () => {
  const token = getAccessToken();
  return token ? { headers: { "Authorization": `Bearer ${token}` } } : { headers: {} };
};

// Action creators modernizados para React 19
export const fetchProductsByWarehouse = (warehouseId, isNeedResponse = false) => {
  const messages = {
    success: 'Productos por almacén listados',
    error: 'Ocurrió un error al obtener productos por almacén.'
  };
  
  return async (dispatch) => {
    try {
      const result = await fetchRequest(dispatch, `${apiUrl}/${warehouseId}`, getAuthHeaders(), messages, isNeedResponse);
      return result;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const transferProducts = (sourceWarehouseId, destinyWarehouseId, products, userId) => {
  const messages = {
    success: 'Transferencia realizada exitosamente.',
    error: 'Ocurrió un error al transferir productos.'
  };
  
  return async (dispatch) => {
    try {
      const transferData = { sourceWarehouseId, destinyWarehouseId, products, userId };
      const result = await postRequest(dispatch, apiUrl, transferData, getAuthHeaders(), messages);
      return result;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const fetchAllTransfers = (isNeedResponse = false) => {
  const messages = {
    success: 'Transferencias listadas',
    error: 'Ocurrió un error al listar transferencias.'
  };
  
  return async (dispatch) => {
    try {
      const response = await fetchRequest(dispatch, `${apiUrl}/`, getAuthHeaders(), messages, isNeedResponse);
      
      // Validación robusta de la respuesta
      if (!response) {
        console.warn('La respuesta del servidor está vacía, estableciendo transferencias vacías');
        dispatch(setDataStore(FETCH_TRANSFERS, []));
        return [];
      }
      
      // Manejo de diferentes formatos de respuesta
      let transfers = [];
      
      if (Array.isArray(response)) {
        // Si la respuesta es directamente un array
        transfers = response;
      } else if (response && typeof response === 'object' && Array.isArray(response.transfers)) {
        // Si la respuesta es un objeto con propiedad transfers
        transfers = response.transfers;
      } else if (response && typeof response === 'object' && response.data && Array.isArray(response.data.transfers)) {
        // Si la respuesta tiene estructura { data: { transfers: [...] } }
        transfers = response.data.transfers;
      } else {
        console.warn('Formato de respuesta inesperado:', response);
      }
      
      dispatch(setDataStore(FETCH_TRANSFERS, transfers));
      return transfers;
    } catch (error) {
      console.error('Error en fetchAllTransfers:', error);
      dispatch(errorDataStore(error));
      
      // Asegurar que siempre se establece un array vacío en caso de error
      dispatch(setDataStore(FETCH_TRANSFERS, []));
      throw error;
    }
  };
};

// Resto del código se mantiene igual...
export const transferProductsWithValidation = (sourceWarehouseId, destinyWarehouseId, products, userId) => {
  return async (dispatch) => {
    // Validación básica de parámetros requeridos
    if (!sourceWarehouseId) {
      const error = new Error('El almacén de origen (sourceWarehouseId) es requerido');
      dispatch(errorDataStore(error));
      throw error;
    }

    if (!destinyWarehouseId) {
      const error = new Error('El almacén de destino (destinyWarehouseId) es requerido');
      dispatch(errorDataStore(error));
      throw error;
    }

    if (sourceWarehouseId === destinyWarehouseId) {
      const error = new Error('El almacén de origen y destino no pueden ser el mismo');
      dispatch(errorDataStore(error));
      throw error;
    }

    if (!products || !Array.isArray(products) || products.length === 0) {
      const error = new Error('Se debe especificar al menos un producto para transferir');
      dispatch(errorDataStore(error));
      throw error;
    }

    if (!userId) {
      const error = new Error('El ID del usuario (userId) es requerido');
      dispatch(errorDataStore(error));
      throw error;
    }

    // Validar estructura de productos
    const invalidProducts = products.filter(product => 
      !product.id || !product.quantity || product.quantity <= 0
    );

    if (invalidProducts.length > 0) {
      const error = new Error('Todos los productos deben tener un ID válido y cantidad mayor a 0');
      dispatch(errorDataStore(error));
      throw error;
    }

    return dispatch(transferProducts(sourceWarehouseId, destinyWarehouseId, products, userId));
  };
};

// Función helper para obtener productos disponibles con validación
export const fetchProductsByWarehouseWithValidation = (warehouseId, isNeedResponse = false) => {
  return async (dispatch) => {
    if (!warehouseId) {
      const error = new Error('El ID del almacén (warehouseId) es requerido');
      dispatch(errorDataStore(error));
      throw error;
    }

    return dispatch(fetchProductsByWarehouse(warehouseId, isNeedResponse));
  };
};

// Hook personalizado para usar con React 19
export const useInventoryTransfersActions = () => {
  const dispatch = useDispatch();
  
  return {
    fetchProductsByWarehouse: (warehouseId, isNeedResponse) => 
      dispatch(fetchProductsByWarehouse(warehouseId, isNeedResponse)),
    fetchProductsByWarehouseWithValidation: (warehouseId, isNeedResponse) => 
      dispatch(fetchProductsByWarehouseWithValidation(warehouseId, isNeedResponse)),
    transferProducts: (sourceWarehouseId, destinyWarehouseId, products, userId) => 
      dispatch(transferProducts(sourceWarehouseId, destinyWarehouseId, products, userId)),
    transferProductsWithValidation: (sourceWarehouseId, destinyWarehouseId, products, userId) => 
      dispatch(transferProductsWithValidation(sourceWarehouseId, destinyWarehouseId, products, userId)),
    fetchAllTransfers: (isNeedResponse) => 
      dispatch(fetchAllTransfers(isNeedResponse))
  };
};

// Versión con RTK Query (alternativa moderna)
/*
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const inventoryTransfersApi = createApi({
  reducerPath: 'inventoryTransfersApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${ConfigSite.SERVICE_URL}/inventory/transfer`,
    prepareHeaders: (headers) => {
      const token = getAccessToken();
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Transfer', 'WarehouseProducts'],
  endpoints: (builder) => ({
    getTransfers: builder.query({
      query: () => '/',
      transformResponse: (response) => response.transfers,
      providesTags: ['Transfer'],
    }),
    getProductsByWarehouse: builder.query({
      query: (warehouseId) => `/${warehouseId}`,
      providesTags: (result, error, warehouseId) => [
        { type: 'WarehouseProducts', id: warehouseId }
      ],
    }),
    transferProducts: builder.mutation({
      query: ({ sourceWarehouseId, destinyWarehouseId, products, userId }) => ({
        url: '',
        method: 'POST',
        body: { sourceWarehouseId, destinyWarehouseId, products, userId },
      }),
      invalidatesTags: ['Transfer', 'WarehouseProducts'],
    }),
  }),
});

export const {
  useGetTransfersQuery,
  useGetProductsByWarehouseQuery,
  useLazyGetProductsByWarehouseQuery,
  useTransferProductsMutation,
} = inventoryTransfersApi;

// Hook personalizado con validación para RTK Query
export const useTransferProductsWithValidation = () => {
  const [transferProducts, { isLoading, error }] = useTransferProductsMutation();

  const transferWithValidation = async (sourceWarehouseId, destinyWarehouseId, products, userId) => {
    // Validaciones
    if (!sourceWarehouseId) {
      throw new Error('El almacén de origen (sourceWarehouseId) es requerido');
    }

    if (!destinyWarehouseId) {
      throw new Error('El almacén de destino (destinyWarehouseId) es requerido');
    }

    if (sourceWarehouseId === destinyWarehouseId) {
      throw new Error('El almacén de origen y destino no pueden ser el mismo');
    }

    if (!products || !Array.isArray(products) || products.length === 0) {
      throw new Error('Se debe especificar al menos un producto para transferir');
    }

    if (!userId) {
      throw new Error('El ID del usuario (userId) es requerido');
    }

    const invalidProducts = products.filter(product => 
      !product.id || !product.quantity || product.quantity <= 0
    );

    if (invalidProducts.length > 0) {
      throw new Error('Todos los productos deben tener un ID válido y cantidad mayor a 0');
    }

    return transferProducts({ sourceWarehouseId, destinyWarehouseId, products, userId });
  };

  return {
    transferProductsWithValidation: transferWithValidation,
    isLoading,
    error
  };
};
*/