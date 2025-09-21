import { ADD_WAREHOUSE, EDIT_WAREHOUSE, DELETE_WAREHOUSE, FETCH_WAREHOUSE } from './actionsTypes'
import { postRequest, patchRequest, deleteRequest, fetchRequest, setDataStore, errorDataStore } from './request'
import ConfigSite from './../configSite'
import { useActionState, useOptimistic } from 'react'
import { useFormStatus } from 'react-dom'

const ACCESS_TOKEN = localStorage.getItem('accessToken')
const apiUrl = `${ConfigSite.SERVICE_URL}/warehouses`
const headerRequest = { headers: {"Authorization" : `Bearer ${ACCESS_TOKEN}`} }

// Hook personalizado para manejar estado de acción
export const useWarehouseActionState = (actionType, initialState = null) => {
  const [state, formAction, isPending] = useActionState(
    async (previousState, formData) => {
      try {
        let response;
        const id = formData.get('id');
        const item = Object.fromEntries(formData);

        switch (actionType) {
          case ADD_WAREHOUSE:
            response = await postRequest(`${apiUrl}`, item, headerRequest);
            return { success: 'Almacén ha sido creado satisfactoriamente!', warehouse: response.warehouse };
          case EDIT_WAREHOUSE:
            response = await patchRequest(`${apiUrl}/${id}`, item, headerRequest);
            return { success: 'Almacén ha sido actualizado satisfactoriamente!', warehouse: response.warehouse };
          case DELETE_WAREHOUSE:
            await deleteRequest(`${apiUrl}/${id}`, headerRequest);
            return { success: 'Almacén eliminado satisfactoriamente!', id };
          default:
            return previousState;
        }
      } catch (error) {
        return { error: 'Ocurrió un error al procesar la solicitud.', details: error };
      }
    },
    initialState
  );

  return [state, formAction, isPending];
};

// Hook para creación optimista de almacenes
export const useCreateWarehouse = () => {
  const [optimisticWarehouse, setOptimisticWarehouse] = useOptimistic(null, (currentState, newWarehouse) => newWarehouse);
  const [state, formAction, isPending] = useWarehouseActionState(ADD_WAREHOUSE);

  const submitAction = async (formData) => {
    setOptimisticWarehouse(Object.fromEntries(formData));
    await formAction(formData);
  };

  return { optimisticWarehouse, state, submitAction, isPending };
};

// Hook para edición optimista
export const useEditWarehouse = () => {
  const [optimisticWarehouse, setOptimisticWarehouse] = useOptimistic(null, (currentState, updatedWarehouse) => updatedWarehouse);
  const [state, formAction, isPending] = useWarehouseActionState(EDIT_WAREHOUSE);

  const submitAction = async (formData) => {
    setOptimisticWarehouse(Object.fromEntries(formData));
    await formAction(formData);
  };

  return { optimisticWarehouse, state, submitAction, isPending };
};

// Función para obtener almacenes (manteniendo compatibilidad)
export const fetchAll = (isNeedResponse) => {
  return async (dispatch) => {
    const messages = {
      success: 'Almacenes listados',
      error: 'Ocurrió un error al listar almacenes.'
    }

    try {
      const { warehouses } = await fetchRequest(dispatch, `${apiUrl}/`, headerRequest, messages, isNeedResponse)
      dispatch(setDataStore(FETCH_WAREHOUSE, warehouses))
    } catch(error) {
      dispatch(errorDataStore(error))
    }
  }
}

// Funciones de compatibilidad para componentes existentes
export const create = (item) => async (dispatch) => {
  const messages = {
    success: 'Almacén ha sido creado satisfactoriamente!',
    error: 'Ocurrió un error al crear almacén.'
  }

  try {
    const { warehouse } = await postRequest(dispatch, `${apiUrl}`, item, headerRequest, messages)
    dispatch(setDataStore(ADD_WAREHOUSE, Object.assign({}, warehouse)))
  } catch(error) {
    dispatch(errorDataStore(error))
  }
}

export const edit = (item) => async (dispatch) => {
  const messages = {
    success: 'Almacén ha sido actualizado satisfactoriamente!',
    error: 'Ocurrió un error al actualizar almacén.'
  }

  try {
    const { warehouse } = await patchRequest(dispatch, `${apiUrl}/${item.id}`, item, headerRequest, messages)
    dispatch(setDataStore(EDIT_WAREHOUSE, warehouse))
  } catch(error) {
    dispatch(errorDataStore(error))
  }
}

export const remove = (id) => async (dispatch) => {
  const messages = {
    success: 'Almacén eliminado satisfactoriamente!',
    error: 'Ocurrió un error al eliminar almacén.'
  }

  try {
    await deleteRequest(dispatch, `${apiUrl}/${id}`, headerRequest, messages)
    dispatch(setDataStore(DELETE_WAREHOUSE, { id }))
  } catch (error) {
    dispatch(errorDataStore(error))
  }
}

// Componente de botón de formulario con estado de pendiente
export function SubmitButton({ children }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Procesando...' : children}
    </button>
  );
}