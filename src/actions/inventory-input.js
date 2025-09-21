import {
  FETCH_INPUT, 
  FETCH_INPUT_UNIQUE_PRODUCTS,
  FETCH_INVENTORY_QUERY_INPUTS 
} from './actionsTypes';
import { postRequest, patchRequest, deleteRequest, fetchRequest, setDataStore, errorDataStore } from './request';
import { useDispatch } from 'react-redux';
import ConfigSite from './../configSite';

// Función helper para obtener el token de forma segura
const getAccessToken = () => {
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage.getItem('accessToken');
  }
  return null;
};

const apiUrl = `${ConfigSite.SERVICE_URL}/inventory/inputs`;

// Helper para crear headers con token actualizado
const getAuthHeaders = () => {
  const token = getAccessToken();
  return token ? { headers: { "Authorization": `Bearer ${token}` } } : { headers: {} };
};

// Action creators modernizados para React 19
export const create = (item) => {
  const messages = {
    success: 'Entrada inventario ha sido creada satisfactoriamente!',
    error: 'Ocurrió un error al crear entrada inventario.'
  };
  
  return async (dispatch) => {
    try {
      await postRequest(dispatch, apiUrl, item, getAuthHeaders(), messages);
      const { inputs } = await fetchRequest(dispatch, `${apiUrl}/`, getAuthHeaders(), messages, false);
      dispatch(setDataStore(FETCH_INPUT, inputs));
      return inputs;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const edit = (item) => {
  const messages = {
    success: 'Entrada inventario ha sido actualizada satisfactoriamente!',
    error: 'Ocurrió un error al actualizar entrada inventario.'
  };
  
  return async (dispatch) => {
    try {
      await patchRequest(dispatch, `${apiUrl}/${item.id}`, item, getAuthHeaders(), messages);
      const { inputs } = await fetchRequest(dispatch, `${apiUrl}/`, getAuthHeaders(), messages, false);
      dispatch(setDataStore(FETCH_INPUT, inputs));
      return inputs;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const remove = (id) => {
  const messages = {
    success: 'Entrada inventario eliminada satisfactoriamente!',
    error: 'Ocurrió un error al eliminar entrada inventario.'
  };
  
  return async (dispatch) => {
    try {
      await deleteRequest(dispatch, `${apiUrl}/${id}`, getAuthHeaders(), messages);
      const { inputs } = await fetchRequest(dispatch, `${apiUrl}/`, getAuthHeaders(), messages, false);
      dispatch(setDataStore(FETCH_INPUT, inputs));
      return inputs;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const fetchAll = (isNeedResponse = false) => {
  const messages = {
    success: 'Entradas inventario listadas',
    error: 'Ocurrió un error al listar entradas inventario.'
  };
  
  return async (dispatch) => {
    try {
      const { inputs } = await fetchRequest(dispatch, `${apiUrl}/`, getAuthHeaders(), messages, isNeedResponse);
      dispatch(setDataStore(FETCH_INPUT, inputs));
      return inputs;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const fetchUniqueInputProducts = (isNeedResponse = false) => {
  const messages = {
    success: 'Productos únicos de entradas inventario listados',
    error: 'Ocurrió un error al listar productos de entradas inventario.'
  };
  
  return async (dispatch) => {
    try {
      const { uniqueInputProducts } = await fetchRequest(dispatch, `${apiUrl}/products`, getAuthHeaders(), messages, isNeedResponse);
      dispatch(setDataStore(FETCH_INPUT_UNIQUE_PRODUCTS, uniqueInputProducts));
      return uniqueInputProducts;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const queryInputs = (filters) => {
  const messages = {
    success: 'Filtrado de productos satisfactorio!',
    error: 'Ocurrió un error al filtrar productos de entradas inventario.'
  };
  
  return async (dispatch) => {
    try {
      const { startDate, endDate, warehouseId, markId, productId } = filters;
      const queryRequest = `${apiUrl}/query/${startDate}/${endDate}/${warehouseId}/${markId}/${productId}`;
      const { queryInputs } = await fetchRequest(dispatch, queryRequest, getAuthHeaders(), messages, false);
      dispatch(setDataStore(FETCH_INVENTORY_QUERY_INPUTS, queryInputs));
      return queryInputs;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Hook personalizado para usar con React 19 (opcional)
export const useInventoryInputsActions = () => {
  const dispatch = useDispatch();
  
  return {
    createInput: (item) => dispatch(create(item)),
    editInput: (item) => dispatch(edit(item)),
    removeInput: (id) => dispatch(remove(id)),
    fetchAllInputs: (isNeedResponse) => dispatch(fetchAll(isNeedResponse)),
    fetchUniqueInputProducts: (isNeedResponse) => dispatch(fetchUniqueInputProducts(isNeedResponse)),
    queryInputs: (filters) => dispatch(queryInputs(filters))
  };
};

// Versión con RTK Query (alternativa moderna)
/*
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const inventoryInputsApi = createApi({
  reducerPath: 'inventoryInputsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${ConfigSite.SERVICE_URL}/inventory/inputs`,
    prepareHeaders: (headers) => {
      const token = getAccessToken();
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['InventoryInput', 'UniqueProducts', 'QueryResults'],
  endpoints: (builder) => ({
    getInputs: builder.query({
      query: () => '/',
      transformResponse: (response) => response.inputs,
      providesTags: ['InventoryInput'],
    }),
    getUniqueProducts: builder.query({
      query: () => '/products',
      transformResponse: (response) => response.uniqueInputProducts,
      providesTags: ['UniqueProducts'],
    }),
    queryInputs: builder.query({
      query: ({ startDate, endDate, warehouseId, markId, productId }) => 
        `/query/${startDate}/${endDate}/${warehouseId}/${markId}/${productId}`,
      transformResponse: (response) => response.queryInputs,
      providesTags: ['QueryResults'],
    }),
    createInput: builder.mutation({
      query: (newInput) => ({
        url: '',
        method: 'POST',
        body: newInput,
      }),
      invalidatesTags: ['InventoryInput'],
    }),
    updateInput: builder.mutation({
      query: ({ id, ...patch }) => ({
        url: `/${id}`,
        method: 'PATCH',
        body: patch,
      }),
      invalidatesTags: ['InventoryInput'],
    }),
    deleteInput: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['InventoryInput'],
    }),
  }),
});

export const {
  useGetInputsQuery,
  useGetUniqueProductsQuery,
  useQueryInputsQuery,
  useCreateInputMutation,
  useUpdateInputMutation,
  useDeleteInputMutation,
} = inventoryInputsApi;
*/