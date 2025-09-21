import { ADD_EXPENSES, EDIT_EXPENSES, DELETE_EXPENSES, FETCH_EXPENSES } from './actionsTypes';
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

const apiUrl = `${ConfigSite.SERVICE_URL}/accountingRecords`;

// Helper para crear headers con token actualizado
const getAuthHeaders = () => {
  const token = getAccessToken();
  return token ? { headers: { "Authorization": `Bearer ${token}` } } : { headers: {} };
};

// Action creators modernizados para React 19
export const create = (item) => {
  const messages = {
    success: 'Gasto ha sido creado satisfactoriamente!',
    error: 'Ocurrió un error al crear Gasto.'
  };
  
  return async (dispatch) => {
    try {
      const result = await postRequest(dispatch, apiUrl, item, getAuthHeaders(), messages);
      dispatch(setDataStore(ADD_EXPENSES, { ...result }));
      return result;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const edit = (item) => {
  const messages = {
    success: 'Gasto ha sido actualizado satisfactoriamente!',
    error: 'Ocurrió un error al actualizar Gasto.'
  };
  
  return async (dispatch) => {
    try {
      const result = await patchRequest(dispatch, `${apiUrl}/${item.id}`, item, getAuthHeaders(), messages);
      dispatch(setDataStore(EDIT_EXPENSES, result));
      return result;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const remove = (id) => {
  const messages = {
    success: 'Gasto eliminado satisfactoriamente!',
    error: 'Ocurrió un error al eliminar Gasto.'
  };
  
  return async (dispatch) => {
    try {
      await deleteRequest(dispatch, `${apiUrl}/${id}`, getAuthHeaders(), messages);
      dispatch(setDataStore(DELETE_EXPENSES, { id }));
      return { id };
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const fetchAll = (isNeedResponse = false) => {
  const messages = {
    success: 'Gastos listados',
    error: 'Ocurrió un error al listar Gastos.'
  };
  
  return async (dispatch) => {
    try {
      const result = await fetchRequest(dispatch, `${apiUrl}/expenses`, getAuthHeaders(), messages, isNeedResponse);
      const expenses = Array.isArray(result) ? result : [];
      dispatch(setDataStore(FETCH_EXPENSES, expenses));
      return expenses;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Hook personalizado para usar con React 19 (opcional)
export const useExpensesActions = () => {
  const dispatch = useDispatch();
  
  return {
    createExpense: (item) => dispatch(create(item)),
    editExpense: (item) => dispatch(edit(item)),
    removeExpense: (id) => dispatch(remove(id)),
    fetchAllExpenses: (isNeedResponse) => dispatch(fetchAll(isNeedResponse))
  };
};

// Versión con RTK Query (alternativa moderna)
/*
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const expensesApi = createApi({
  reducerPath: 'expensesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${ConfigSite.SERVICE_URL}/accountingRecords`,
    prepareHeaders: (headers) => {
      const token = getAccessToken();
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Expense'],
  endpoints: (builder) => ({
    getExpenses: builder.query({
      query: () => '/expenses',
      providesTags: ['Expense'],
    }),
    createExpense: builder.mutation({
      query: (newExpense) => ({
        url: '',
        method: 'POST',
        body: newExpense,
      }),
      invalidatesTags: ['Expense'],
    }),
    updateExpense: builder.mutation({
      query: ({ id, ...patch }) => ({
        url: `/${id}`,
        method: 'PATCH',
        body: patch,
      }),
      invalidatesTags: ['Expense'],
    }),
    deleteExpense: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Expense'],
    }),
  }),
});

export const {
  useGetExpensesQuery,
  useCreateExpenseMutation,
  useUpdateExpenseMutation,
  useDeleteExpenseMutation,
} = expensesApi;
*/