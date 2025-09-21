import { ADD_INVOICE, EDIT_INVOICE, DELETE_INVOICE, FETCH_INVOICE } from './actionsTypes';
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

const apiUrl = `${ConfigSite.SERVICE_URL}/invoices`;

// Helper para crear headers con token actualizado
const getAuthHeaders = () => {
  const token = getAccessToken();
  return token ? { headers: { "Authorization": `Bearer ${token}` } } : { headers: {} };
};

// Action creators modernizados para React 19
export const create = (item) => {
  const messages = {
    success: 'Factura ha sido creada satisfactoriamente!',
    error: 'Ocurrió un error al crear Factura.'
  };
  
  return async (dispatch) => {
    try {
      const result = await postRequest(dispatch, apiUrl, item, getAuthHeaders(), messages);
      dispatch(setDataStore(ADD_INVOICE, { ...result }));
      return result;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const edit = (item) => {
  const messages = {
    success: 'Factura ha sido actualizada satisfactoriamente!',
    error: 'Ocurrió un error al actualizar Factura.'
  };
  
  return async (dispatch) => {
    try {
      const result = await patchRequest(dispatch, `${apiUrl}/${item.id}`, item, getAuthHeaders(), messages);
      dispatch(setDataStore(EDIT_INVOICE, result));
      return result;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const remove = (id) => {
  const messages = {
    success: 'Factura eliminada satisfactoriamente!',
    error: 'Ocurrió un error al eliminar Factura.'
  };
  
  return async (dispatch) => {
    try {
      await deleteRequest(dispatch, `${apiUrl}/${id}`, getAuthHeaders(), messages);
      dispatch(setDataStore(DELETE_INVOICE, { id }));
      return { id };
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const fetchAll = (isNeedResponse = false) => {
  const messages = {
    success: 'Facturas listadas',
    error: 'Ocurrió un error al listar Facturas.'
  };
  
  return async (dispatch) => {
    try {
      const result = await fetchRequest(dispatch, `${apiUrl}/`, getAuthHeaders(), messages, isNeedResponse);
      const invoices = Array.isArray(result) ? result : [];
      dispatch(setDataStore(FETCH_INVOICE, invoices));
      return invoices;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Función con validación para crear facturas
export const createInvoiceWithValidation = (item) => {
  return async (dispatch) => {
    // Validación básica de factura
    if (!item || typeof item !== 'object') {
      const error = new Error('Los datos de la factura son requeridos');
      dispatch(errorDataStore(error));
      throw error;
    }

    // Validaciones de campos requeridos
    const requiredFields = ['customerId', 'items', 'total'];
    const missingFields = requiredFields.filter(field => !item[field]);
    
    if (missingFields.length > 0) {
      const error = new Error(`Campos requeridos faltantes: ${missingFields.join(', ')}`);
      dispatch(errorDataStore(error));
      throw error;
    }

    // Validar items de la factura
    if (!Array.isArray(item.items) || item.items.length === 0) {
      const error = new Error('La factura debe contener al menos un item');
      dispatch(errorDataStore(error));
      throw error;
    }

    // Validar estructura de items
    const invalidItems = item.items.filter(invoiceItem => 
      !invoiceItem.productId || !invoiceItem.quantity || invoiceItem.quantity <= 0 || !invoiceItem.price || invoiceItem.price < 0
    );

    if (invalidItems.length > 0) {
      const error = new Error('Todos los items deben tener productId, cantidad mayor a 0 y precio válido');
      dispatch(errorDataStore(error));
      throw error;
    }

    // Validar total
    if (typeof item.total !== 'number' || item.total <= 0) {
      const error = new Error('El total de la factura debe ser un número mayor a 0');
      dispatch(errorDataStore(error));
      throw error;
    }

    return dispatch(create(item));
  };
};

// Función con validación para editar facturas
export const editInvoiceWithValidation = (item) => {
  return async (dispatch) => {
    if (!item || !item.id) {
      const error = new Error('El ID de la factura es requerido para actualizar');
      dispatch(errorDataStore(error));
      throw error;
    }

    return dispatch(createInvoiceWithValidation(item));
  };
};

// Hook personalizado para usar con React 19
export const useInvoicesActions = () => {
  const dispatch = useDispatch();
  
  return {
    createInvoice: (item) => dispatch(create(item)),
    createInvoiceWithValidation: (item) => dispatch(createInvoiceWithValidation(item)),
    editInvoice: (item) => dispatch(edit(item)),
    editInvoiceWithValidation: (item) => dispatch(editInvoiceWithValidation(item)),
    removeInvoice: (id) => dispatch(remove(id)),
    fetchAllInvoices: (isNeedResponse) => dispatch(fetchAll(isNeedResponse))
  };
};
