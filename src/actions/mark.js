
import { ADD_MARK, EDIT_MARK, DELETE_MARK, FETCH_MARK } from './actionsTypes';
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

const apiUrl = `${ConfigSite.SERVICE_URL}/marks`;

// Helper para crear headers con token actualizado
const getAuthHeaders = () => {
  const token = getAccessToken();
  return token ? { headers: { "Authorization": `Bearer ${token}` } } : { headers: {} };
};

// Action creators modernizados para React 19
export const create = (item) => {
  const messages = {
    success: 'Marca ha sido creada satisfactoriamente!',
    error: 'Ocurrió un error al crear Marca.'
  };
  
  return async (dispatch) => {
    try {
      const { mark } = await postRequest(dispatch, apiUrl, item, getAuthHeaders(), messages);
      dispatch(setDataStore(ADD_MARK, { ...mark }));
      return mark;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const edit = (item) => {
  const messages = {
    success: 'Marca ha sido actualizada satisfactoriamente!',
    error: 'Ocurrió un error al actualizar Marca.'
  };
  
  return async (dispatch) => {
    try {
      const { mark } = await patchRequest(dispatch, `${apiUrl}/${item.id}`, item, getAuthHeaders(), messages);
      dispatch(setDataStore(EDIT_MARK, mark));
      return mark;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const remove = (id) => {
  const messages = {
    success: 'Marca eliminada satisfactoriamente!',
    error: 'Ocurrió un error al eliminar Marca.'
  };
  
  return async (dispatch) => {
    try {
      await deleteRequest(dispatch, `${apiUrl}/${id}`, getAuthHeaders(), messages);
      dispatch(setDataStore(DELETE_MARK, { id }));
      return { id };
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const fetchAll = (isNeedResponse = false) => {
  const messages = {
    success: 'Marcas listadas',
    error: 'Ocurrió un error al listar Marcas.'
  };
  
  return async (dispatch) => {
    try {
      const { marks } = await fetchRequest(dispatch, `${apiUrl}/`, getAuthHeaders(), messages, isNeedResponse);
      dispatch(setDataStore(FETCH_MARK, marks));
      return marks;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Función con validación para crear marcas
export const createMarkWithValidation = (item) => {
  return async (dispatch) => {
    // Validación básica de marca
    if (!item || typeof item !== 'object') {
      const error = new Error('Los datos de la marca son requeridos');
      dispatch(errorDataStore(error));
      throw error;
    }

    // Validaciones de campos requeridos
    if (!item.name || item.name.trim() === '') {
      const error = new Error('El nombre de la marca es requerido');
      dispatch(errorDataStore(error));
      throw error;
    }

    // Validar longitud del nombre
    if (item.name.trim().length < 2) {
      const error = new Error('El nombre de la marca debe tener al menos 2 caracteres');
      dispatch(errorDataStore(error));
      throw error;
    }

    // Validar caracteres especiales (solo letras, números, espacios y guiones)
    const nameRegex = /^[a-zA-Z0-9\s\-áéíóúÁÉÍÓÚñÑ]+$/;
    if (!nameRegex.test(item.name.trim())) {
      const error = new Error('El nombre de la marca solo puede contener letras, números, espacios y guiones');
      dispatch(errorDataStore(error));
      throw error;
    }

    // Validar descripción si está presente
    if (item.description && item.description.length > 500) {
      const error = new Error('La descripción no puede exceder los 500 caracteres');
      dispatch(errorDataStore(error));
      throw error;
    }

    // Limpiar datos antes de enviar
    const cleanedItem = {
      ...item,
      name: item.name.trim(),
      description: item.description ? item.description.trim() : ''
    };

    return dispatch(create(cleanedItem));
  };
};

// Función con validación para editar marcas
export const editMarkWithValidation = (item) => {
  return async (dispatch) => {
    if (!item || !item.id) {
      const error = new Error('El ID de la marca es requerido para actualizar');
      dispatch(errorDataStore(error));
      throw error;
    }

    return dispatch(createMarkWithValidation(item));
  };
};

// Función para buscar marca por nombre
export const findMarkByName = (name, isNeedResponse = false) => {
  const messages = {
    success: 'Búsqueda de marca completada',
    error: 'Ocurrió un error al buscar la marca.'
  };
  
  return async (dispatch) => {
    try {
      if (!name || name.trim() === '') {
        const error = new Error('El nombre de búsqueda es requerido');
        dispatch(errorDataStore(error));
        throw error;
      }

      const searchQuery = encodeURIComponent(name.trim());
      const result = await fetchRequest(
        dispatch, 
        `${apiUrl}/search?name=${searchQuery}`, 
        getAuthHeaders(), 
        messages, 
        isNeedResponse
      );
      
      return result;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Hook personalizado para usar con React 19
export const useMarksActions = () => {
  const dispatch = useDispatch();
  
  return {
    createMark: (item) => dispatch(create(item)),
    createMarkWithValidation: (item) => dispatch(createMarkWithValidation(item)),
    editMark: (item) => dispatch(edit(item)),
    editMarkWithValidation: (item) => dispatch(editMarkWithValidation(item)),
    removeMark: (id) => dispatch(remove(id)),
    fetchAllMarks: (isNeedResponse) => dispatch(fetchAll(isNeedResponse)),
    findMarkByName: (name, isNeedResponse) => dispatch(findMarkByName(name, isNeedResponse))
  };
};