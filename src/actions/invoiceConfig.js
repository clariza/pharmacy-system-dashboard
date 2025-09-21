import { ADD_INVOICE_CONFIG, EDIT_INVOICE_CONFIG, DELETE_INVOICE_CONFIG, FETCH_INVOICE_CONFIG } from './actionsTypes';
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

const apiUrl = `${ConfigSite.SERVICE_URL}/invoiceConfigs`;

// Helper para crear headers con token actualizado
const getAuthHeaders = () => {
  const token = getAccessToken();
  return token ? { headers: { "Authorization": `Bearer ${token}` } } : { headers: {} };
};

// Action creators modernizados para React 19
export const create = (item) => {
  const messages = {
    success: 'Configuración de Factura ha sido creada satisfactoriamente!',
    error: 'Ocurrió un error al crear configuración de Factura.'
  };
  
  return async (dispatch) => {
    try {
      const result = await postRequest(dispatch, apiUrl, item, getAuthHeaders(), messages);
      dispatch(setDataStore(ADD_INVOICE_CONFIG, { ...result }));
      return result;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const edit = (item) => {
  const messages = {
    success: 'Configuración de factura ha sido actualizada satisfactoriamente!',
    error: 'Ocurrió un error al actualizar configuración de Factura.'
  };
  
  return async (dispatch) => {
    try {
      const result = await patchRequest(dispatch, `${apiUrl}/${item.id}`, item, getAuthHeaders(), messages);
      dispatch(setDataStore(EDIT_INVOICE_CONFIG, result));
      return result;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const remove = (id) => {
  const messages = {
    success: 'Configuración de factura eliminada satisfactoriamente!',
    error: 'Ocurrió un error al eliminar configuración de Factura.'
  };
  
  return async (dispatch) => {
    try {
      await deleteRequest(dispatch, `${apiUrl}/${id}`, getAuthHeaders(), messages);
      dispatch(setDataStore(DELETE_INVOICE_CONFIG, { id }));
      return { id };
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const fetchAll = (isNeedResponse = false) => {
  const messages = {
    success: 'Configuraciones de Facturas listadas',
    error: 'Ocurrió un error al listar configuraciones de Facturas.'
  };
  
  return async (dispatch) => {
    try {
      const result = await fetchRequest(dispatch, `${apiUrl}/`, getAuthHeaders(), messages, isNeedResponse);
      const invoiceConfigs = Array.isArray(result) ? result : [];
      dispatch(setDataStore(FETCH_INVOICE_CONFIG, invoiceConfigs));
      return invoiceConfigs;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Función con validación para crear configuración de factura
export const createInvoiceConfigWithValidation = (item) => {
  return async (dispatch) => {
    // Validación básica de configuración
    if (!item || typeof item !== 'object') {
      const error = new Error('Los datos de la configuración de factura son requeridos');
      dispatch(errorDataStore(error));
      throw error;
    }

    // Validaciones de campos requeridos para configuración de factura
    const requiredFields = ['companyName', 'taxId', 'address'];
    const missingFields = requiredFields.filter(field => !item[field] || item[field].trim() === '');
    
    if (missingFields.length > 0) {
      const error = new Error(`Campos requeridos faltantes: ${missingFields.join(', ')}`);
      dispatch(errorDataStore(error));
      throw error;
    }

    // Validar formato de NIT/RUC/Tax ID (básico)
    if (item.taxId && item.taxId.length < 5) {
      const error = new Error('El NIT/RUC debe tener al menos 5 caracteres');
      dispatch(errorDataStore(error));
      throw error;
    }

    // Validar email si está presente
    if (item.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(item.email)) {
        const error = new Error('El formato del email no es válido');
        dispatch(errorDataStore(error));
        throw error;
      }
    }

    // Validar teléfono si está presente
    if (item.phone && item.phone.length < 7) {
      const error = new Error('El teléfono debe tener al menos 7 dígitos');
      dispatch(errorDataStore(error));
      throw error;
    }

    // Validar configuraciones numéricas
    if (item.invoiceNumberSequence && (!Number.isInteger(item.invoiceNumberSequence) || item.invoiceNumberSequence < 1)) {
      const error = new Error('La secuencia de numeración debe ser un número entero mayor a 0');
      dispatch(errorDataStore(error));
      throw error;
    }

    return dispatch(create(item));
  };
};

// Función con validación para editar configuración
export const editInvoiceConfigWithValidation = (item) => {
  return async (dispatch) => {
    if (!item || !item.id) {
      const error = new Error('El ID de la configuración es requerido para actualizar');
      dispatch(errorDataStore(error));
      throw error;
    }

    return dispatch(createInvoiceConfigWithValidation(item));
  };
};

// Hook personalizado para usar con React 19
export const useInvoiceConfigsActions = () => {
  const dispatch = useDispatch();
  
  return {
    createInvoiceConfig: (item) => dispatch(create(item)),
    createInvoiceConfigWithValidation: (item) => dispatch(createInvoiceConfigWithValidation(item)),
    editInvoiceConfig: (item) => dispatch(edit(item)),
    editInvoiceConfigWithValidation: (item) => dispatch(editInvoiceConfigWithValidation(item)),
    removeInvoiceConfig: (id) => dispatch(remove(id)),
    fetchAllInvoiceConfigs: (isNeedResponse) => dispatch(fetchAll(isNeedResponse))
  };
};
