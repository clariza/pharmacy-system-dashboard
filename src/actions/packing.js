import { ADD_PACKING, EDIT_PACKING, DELETE_PACKING, FETCH_PACKING } from './actionsTypes';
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

const apiUrl = `${ConfigSite.SERVICE_URL}/packings`;

// Helper para crear headers con token actualizado
const getAuthHeaders = () => {
  const token = getAccessToken();
  return token ? { headers: { "Authorization": `Bearer ${token}` } } : { headers: {} };
};

// Action creators modernizados para React 19
export const create = (item) => {
  const messages = {
    success: 'Empaque ha sido creado satisfactoriamente!',
    error: 'Ocurrió un error al crear Empaque.'
  };
  
  return async (dispatch) => {
    try {
      const { packing } = await postRequest(dispatch, apiUrl, item, getAuthHeaders(), messages);
      dispatch(setDataStore(ADD_PACKING, { ...packing }));
      return packing;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const edit = (item) => {
  const messages = {
    success: 'Empaque ha sido actualizado satisfactoriamente!',
    error: 'Ocurrió un error al actualizar Empaque.'
  };
  
  return async (dispatch) => {
    try {
      const { packing } = await patchRequest(dispatch, `${apiUrl}/${item.id}`, item, getAuthHeaders(), messages);
      dispatch(setDataStore(EDIT_PACKING, packing));
      return packing;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const remove = (id) => {
  const messages = {
    success: 'Empaque eliminado satisfactoriamente!',
    error: 'Ocurrió un error al eliminar Empaque.'
  };
  
  return async (dispatch) => {
    try {
      await deleteRequest(dispatch, `${apiUrl}/${id}`, getAuthHeaders(), messages);
      dispatch(setDataStore(DELETE_PACKING, { id }));
      return { id };
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

export const fetchAll = (isNeedResponse = false) => {
  const messages = {
    success: 'Empaques listados',
    error: 'Ocurrió un error al listar Empaques.'
  };
  
  return async (dispatch) => {
    try {
      const response = await fetchRequest(dispatch, `${apiUrl}/`, getAuthHeaders(), messages, isNeedResponse);
      // Verifica si la respuesta tiene la propiedad 'packings', sino usa el valor directo o un array vacío
      const packings = response?.packings ?? (Array.isArray(response) ? response : []);
      dispatch(setDataStore(FETCH_PACKING, packings));
      return packings;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};
// Función con validación para crear empaques
export const createPackingWithValidation = (item) => {
  return async (dispatch) => {
    // Validación básica de empaque
    if (!item || typeof item !== 'object') {
      const error = new Error('Los datos del empaque son requeridos');
      dispatch(errorDataStore(error));
      throw error;
    }

    // Validaciones de campos requeridos
    if (!item.name || item.name.trim() === '') {
      const error = new Error('El nombre del empaque es requerido');
      dispatch(errorDataStore(error));
      throw error;
    }

    // Validar longitud del nombre
    if (item.name.trim().length < 2) {
      const error = new Error('El nombre del empaque debe tener al menos 2 caracteres');
      dispatch(errorDataStore(error));
      throw error;
    }

    // Validar tipo de empaque si está presente
    const validPackingTypes = ['caja', 'bolsa', 'botella', 'lata', 'frasco', 'sobre', 'tubo', 'blister', 'otro'];
    if (item.type && !validPackingTypes.includes(item.type.toLowerCase())) {
      const error = new Error(`Tipo de empaque inválido. Tipos válidos: ${validPackingTypes.join(', ')}`);
      dispatch(errorDataStore(error));
      throw error;
    }

    // Validar material si está presente
    const validMaterials = ['plastico', 'carton', 'vidrio', 'metal', 'papel', 'aluminio', 'biodegradable', 'otro'];
    if (item.material && !validMaterials.includes(item.material.toLowerCase())) {
      const error = new Error(`Material inválido. Materiales válidos: ${validMaterials.join(', ')}`);
      dispatch(errorDataStore(error));
      throw error;
    }

    // Validar dimensiones si están presentes
    if (item.dimensions) {
      const { length, width, height } = item.dimensions;
      if ((length && length <= 0) || (width && width <= 0) || (height && height <= 0)) {
        const error = new Error('Las dimensiones deben ser números positivos');
        dispatch(errorDataStore(error));
        throw error;
      }
    }

    // Validar peso si está presente
    if (item.weight && (typeof item.weight !== 'number' || item.weight <= 0)) {
      const error = new Error('El peso debe ser un número positivo');
      dispatch(errorDataStore(error));
      throw error;
    }

    // Validar capacidad si está presente
    if (item.capacity && (typeof item.capacity !== 'number' || item.capacity <= 0)) {
      const error = new Error('La capacidad debe ser un número positivo');
      dispatch(errorDataStore(error));
      throw error;
    }

    // Limpiar datos antes de enviar
    const cleanedItem = {
      ...item,
      name: item.name.trim(),
      type: item.type ? item.type.toLowerCase() : undefined,
      material: item.material ? item.material.toLowerCase() : undefined,
      description: item.description ? item.description.trim() : ''
    };

    return dispatch(create(cleanedItem));
  };
};

// Función con validación para editar empaques
export const editPackingWithValidation = (item) => {
  return async (dispatch) => {
    if (!item || !item.id) {
      const error = new Error('El ID del empaque es requerido para actualizar');
      dispatch(errorDataStore(error));
      throw error;
    }

    return dispatch(createPackingWithValidation(item));
  };
};

export const findPackingsByType = (type, isNeedResponse = false) => {
  const messages = {
    success: 'Búsqueda de empaques por tipo completada',
    error: 'Ocurrió un error al buscar empaques por tipo.'
  };
  
  return async (dispatch) => {
    try {
      if (!type || type.trim() === '') {
        const error = new Error('El tipo de empaque es requerido para la búsqueda');
        dispatch(errorDataStore(error));
        throw error;
      }

      const searchType = encodeURIComponent(type.trim().toLowerCase());
      const response = await fetchRequest(
        dispatch, 
        `${apiUrl}/type/${searchType}`, 
        getAuthHeaders(), 
        messages, 
        isNeedResponse
      );
      
      // Verifica si la respuesta tiene la propiedad 'packings', sino usa el valor directo o un array vacío
      const packings = response?.packings ?? (Array.isArray(response) ? response : []);
      return packings;
    } catch (error) {
      dispatch(errorDataStore(error));
      throw error;
    }
  };
};

// Hook personalizado para usar con React 19
export const usePackingsActions = () => {
  const dispatch = useDispatch();
  
  return {
    createPacking: (item) => dispatch(create(item)),
    createPackingWithValidation: (item) => dispatch(createPackingWithValidation(item)),
    editPacking: (item) => dispatch(edit(item)),
    editPackingWithValidation: (item) => dispatch(editPackingWithValidation(item)),
    removePacking: (id) => dispatch(remove(id)),
    fetchAllPackings: (isNeedResponse) => dispatch(fetchAll(isNeedResponse)),
    findPackingsByType: (type, isNeedResponse) => dispatch(findPackingsByType(type, isNeedResponse))
  };
};