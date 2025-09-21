import { 
  DELETE_OUTPUT,
  FETCH_OUTPUT, 
  FETCH_INVENTORY_QUERY_OUTPUTS, 
  FETCH_SALES_WAREHOUSE
} from './actionsTypes';
import { 
  postRequest, 
  patchRequest, 
  deleteRequest, 
  fetchRequest, 
  setDataStore, 
  errorDataStore 
} from './request';
import { useDispatch } from 'react-redux';
import ConfigSite from './../configSite';

// Función helper para obtener el token de forma segura
const getAccessToken = () => {
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage.getItem('accessToken');
  }
  return null;
};

const apiUrl = `${ConfigSite.SERVICE_URL}/inventory/outputs`;

// Helper para crear headers con token actualizado
const getAuthHeaders = () => {
  const token = getAccessToken();
  return token ? { headers: { "Authorization": `Bearer ${token}` } } : { headers: {} };
};

// Action creators modernizados para React 19
export const create = (item) => {
  const messages = {
    success: 'Salida inventario ha sido creada satisfactoriamente!',
    error: 'Ocurrió un error al crear salida inventario.'
  };
  
  return async (dispatch) => {
    try {
      await postRequest(dispatch, apiUrl, item, getAuthHeaders(), messages);
      const { outputs } = await fetchRequest(dispatch, `${apiUrl}/`, getAuthHeaders(), messages, false);
      dispatch(setDataStore(FETCH_OUTPUT, outputs));
      return outputs;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const edit = (item) => {
  const messages = {
    success: 'Salida inventario ha sido actualizada satisfactoriamente!',
    error: 'Ocurrió un error al actualizar salida inventario.'
  };
  
  return async (dispatch) => {
    try {
      await patchRequest(dispatch, `${apiUrl}/${item.id}`, item, getAuthHeaders(), messages);
      const { outputs } = await fetchRequest(dispatch, `${apiUrl}/`, getAuthHeaders(), messages, false);
      dispatch(setDataStore(FETCH_OUTPUT, outputs));
      return outputs;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const remove = (id) => {
  const messages = {
    success: 'Salida inventario eliminada satisfactoriamente!',
    error: 'Ocurrió un error al eliminar salida inventario.'
  };
  
  return async (dispatch) => {
    try {
      await deleteRequest(dispatch, `${apiUrl}/${id}`, getAuthHeaders(), messages);
      dispatch(setDataStore(DELETE_OUTPUT, { id }));
      return { id };
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const fetchAll = (isNeedResponse = false) => {
  const messages = {
    success: 'Salidas inventario listadas',
    error: 'Ocurrió un error al listar salidas inventario.'
  };
  
  return async (dispatch) => {
    try {
      const { outputs } = await fetchRequest(dispatch, `${apiUrl}/`, getAuthHeaders(), messages, isNeedResponse);
      dispatch(setDataStore(FETCH_OUTPUT, outputs));
      return outputs;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const queryOutputs = (filters) => {
  const messages = {
    success: 'Filtrado de productos satisfactorio!',
    error: 'Ocurrió un error al filtrar productos de salidas inventario.'
  };
  
  return async (dispatch) => {
    try {
      const { startDate, endDate, warehouseId, markId, productId } = filters;
      const queryRequest = `${apiUrl}/query/${startDate}/${endDate}/${warehouseId}/${markId}/${productId}`;
      const { queryOutputs } = await fetchRequest(dispatch, queryRequest, getAuthHeaders(), messages, false);
      dispatch(setDataStore(FETCH_INVENTORY_QUERY_OUTPUTS, queryOutputs));
      return queryOutputs;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const getSalesByWarehouse = (warehouseId, isNeedResponse = false) => {
  const messages = {
    success: 'Ventas obtenidas satisfactoriamente!', // Corregido: era "sucess"
    error: 'Ocurrió un error al obtener Ventas por almacén'
  };
  
  return async (dispatch) => {
    try {
      const { salesByWarehouse } = await fetchRequest(
        dispatch, 
        `${apiUrl}/close/cashier/${warehouseId}`, 
        getAuthHeaders(), 
        messages, 
        isNeedResponse
      );
      dispatch(setDataStore(FETCH_SALES_WAREHOUSE, salesByWarehouse));
      return salesByWarehouse;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Función helper para validar filtros de query
export const queryOutputsWithValidation = (filters) => {
  return async (dispatch) => {
    // Validación básica de filtros requeridos
    if (!filters || typeof filters !== 'object') {
      const error = new Error('Los filtros son requeridos y deben ser un objeto');
      dispatch(errorDataStore(error));
      throw error;
    }

    const { startDate, endDate, warehouseId, markId, productId } = filters;
    
    if (!startDate || !endDate) {
      const error = new Error('Las fechas startDate y endDate son requeridas');
      dispatch(errorDataStore(error));
      throw error;
    }

    // Validar formato de fecha básico
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(startDate) || !dateRegex.test(endDate)) {
      const error = new Error('Las fechas deben tener el formato YYYY-MM-DD');
      dispatch(errorDataStore(error));
      throw error;
    }

    return dispatch(queryOutputs(filters));
  };
};

// Hook personalizado para usar con React 19
export const useInventoryOutputsActions = () => {
  const dispatch = useDispatch();
  
  return {
    createOutput: (item) => dispatch(create(item)),
    editOutput: (item) => dispatch(edit(item)),
    removeOutput: (id) => dispatch(remove(id)),
    fetchAllOutputs: (isNeedResponse) => dispatch(fetchAll(isNeedResponse)),
    queryOutputs: (filters) => dispatch(queryOutputs(filters)),
    queryOutputsWithValidation: (filters) => dispatch(queryOutputsWithValidation(filters)),
    getSalesByWarehouse: (warehouseId, isNeedResponse) => dispatch(getSalesByWarehouse(warehouseId, isNeedResponse))
  };
};

// Versión con RTK Query (alternativa moderna)
/*
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const inventoryOutputsApi = createApi({
  reducerPath: 'inventoryOutputsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${ConfigSite.SERVICE_URL}/inventory/outputs`,
    prepareHeaders: (headers) => {
      const token = getAccessToken();
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['InventoryOutput', 'QueryResults', 'SalesByWarehouse'],
  endpoints: (builder) => ({
    getOutputs: builder.query({
      query: () => '/',
      transformResponse: (response) => response.outputs,
      providesTags: ['InventoryOutput'],
    }),
    queryOutputs: builder.query({
      query: ({ startDate, endDate, warehouseId, markId, productId }) => 
        `/query/${startDate}/${endDate}/${warehouseId}/${markId}/${productId}`,
      transformResponse: (response) => response.queryOutputs,
      providesTags: ['QueryResults'],
    }),
    getSalesByWarehouse: builder.query({
      query: (warehouseId) => `/close/cashier/${warehouseId}`,
      transformResponse: (response) => response.salesByWarehouse,
      providesTags: (result, error, warehouseId) => [
        { type: 'SalesByWarehouse', id: warehouseId }
      ],
    }),
    createOutput: builder.mutation({
      query: (newOutput) => ({
        url: '',
        method: 'POST',
        body: newOutput,
      }),
      invalidatesTags: ['InventoryOutput'],
    }),
    updateOutput: builder.mutation({
      query: ({ id, ...patch }) => ({
        url: `/${id}`,
        method: 'PATCH',
        body: patch,
      }),
      invalidatesTags: ['InventoryOutput'],
    }),
    deleteOutput: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['InventoryOutput'],
    }),
  }),
});

export const {
  useGetOutputsQuery,
  useQueryOutputsQuery,
  useGetSalesByWarehouseQuery,
  useLazyQueryOutputsQuery,
  useLazyGetSalesByWarehouseQuery,
  useCreateOutputMutation,
  useUpdateOutputMutation,
  useDeleteOutputMutation,
} = inventoryOutputsApi;

// Hook personalizado con validación para RTK Query
export const useQueryOutputsWithValidation = () => {
  const [queryOutputs, { data, error, isLoading }] = useLazyQueryOutputsQuery();

  const queryWithValidation = (filters) => {
    if (!filters || typeof filters !== 'object') {
      throw new Error('Los filtros son requeridos y deben ser un objeto');
    }

    const { startDate, endDate } = filters;
    
    if (!startDate || !endDate) {
      throw new Error('Las fechas startDate y endDate son requeridas');
    }

    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(startDate) || !dateRegex.test(endDate)) {
      throw new Error('Las fechas deben tener el formato YYYY-MM-DD');
    }

    return queryOutputs(filters);
  };

  return {
    queryOutputsWithValidation: queryWithValidation,
    data,
    error,
    isLoading
  };
};
*/