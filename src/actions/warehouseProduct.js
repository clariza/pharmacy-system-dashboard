import { 
  ADD_WAREHOUSE_PRODUCT, 
  EDIT_WAREHOUSE_PRODUCT, 
  DELETE_WAREHOUSE_PRODUCT, 
  FETCH_WAREHOUSE_PRODUCT 
} from './actionsTypes'
import { 
  postRequest, 
  patchRequest, 
  deleteRequest, 
  fetchRequest, 
  setDataStore, 
  errorDataStore 
} from './request'
import ConfigSite from './../configSite'
import { useActionState, useOptimistic } from 'react'
import { useFormStatus } from 'react-dom'

const ACCESS_TOKEN = localStorage.getItem('accessToken')
const apiUrl = `${ConfigSite.SERVICE_URL}/warehouseProducts`
const headerRequest = { headers: {"Authorization" : `Bearer ${ACCESS_TOKEN}`} }

// Hook personalizado para manejar estado de acción
export const useWarehouseProductActionState = (actionType, initialState = null) => {
  const [state, formAction, isPending] = useActionState(
    async (previousState, formData) => {
      try {
        let response;
        const id = formData.get('id');
        const item = Object.fromEntries(formData);

        switch (actionType) {
          case ADD_WAREHOUSE_PRODUCT:
            response = await postRequest(`${apiUrl}`, item, headerRequest);
            return { success: 'Producto en almacén ha sido creado satisfactoriamente!', warehouseProduct: response.warehouseProduct };
          case EDIT_WAREHOUSE_PRODUCT:
            response = await patchRequest(`${apiUrl}/${id}`, item, headerRequest);
            return { success: 'Producto en almacén ha sido actualizado satisfactoriamente!', warehouseProduct: response.warehouseProduct };
          case DELETE_WAREHOUSE_PRODUCT:
            await deleteRequest(`${apiUrl}/${id}`, headerRequest);
            return { success: 'Producto en almacén eliminado satisfactoriamente!', id };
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

// Hook para creación optimista de productos en almacén
export const useCreateWarehouseProduct = () => {
  const [optimisticWarehouseProduct, setOptimisticWarehouseProduct] = useOptimistic(
    null, 
    (currentState, newWarehouseProduct) => newWarehouseProduct
  );
  const [state, formAction, isPending] = useWarehouseProductActionState(ADD_WAREHOUSE_PRODUCT);

  const submitAction = async (formData) => {
    setOptimisticWarehouseProduct(Object.fromEntries(formData));
    await formAction(formData);
  };

  return { optimisticWarehouseProduct, state, submitAction, isPending };
};

// Hook para edición optimista
export const useEditWarehouseProduct = () => {
  const [optimisticWarehouseProduct, setOptimisticWarehouseProduct] = useOptimistic(
    null, 
    (currentState, updatedWarehouseProduct) => updatedWarehouseProduct
  );
  const [state, formAction, isPending] = useWarehouseProductActionState(EDIT_WAREHOUSE_PRODUCT);

  const submitAction = async (formData) => {
    setOptimisticWarehouseProduct(Object.fromEntries(formData));
    await formAction(formData);
  };

  return { optimisticWarehouseProduct, state, submitAction, isPending };
};

// Funciones de compatibilidad para componentes existentes
export const create = (item) => async (dispatch) => {
  const messages = {
    success: 'Producto en almacén ha sido creado satisfactoriamente!',
    error: 'Ocurrió un error al crear producto en almacén.'
  }

  try {
    const { warehouseProduct } = await postRequest(dispatch, `${apiUrl}`, item, headerRequest, messages)
    dispatch(setDataStore(ADD_WAREHOUSE_PRODUCT, Object.assign({}, warehouseProduct)))
  } catch(error) {
    dispatch(errorDataStore(error))
  }
}

export const edit = (item) => async (dispatch) => {
  const messages = {
    success: 'Producto en almacén ha sido actualizado satisfactoriamente!',
    error: 'Ocurrió un error al actualizar producto en almacén.'
  }

  try {
    const { warehouseProduct } = await patchRequest(dispatch, `${apiUrl}/${item.id}`, item, headerRequest, messages)
    dispatch(setDataStore(EDIT_WAREHOUSE_PRODUCT, warehouseProduct))
  } catch(error) {
    dispatch(errorDataStore(error))
  }
}

export const remove = (id) => async (dispatch) => {
  const messages = {
    success: 'Producto en almacén eliminado satisfactoriamente!',
    error: 'Ocurrió un error al eliminar producto en almacén.'
  }

  try {
    await deleteRequest(dispatch, `${apiUrl}/${id}`, headerRequest, messages)
    dispatch(setDataStore(DELETE_WAREHOUSE_PRODUCT, { id }))
  } catch (error) {
    dispatch(errorDataStore(error))
  }
}

export const fetchAll = (warehouseId, isNeedResponse) => {
  return async (dispatch) => {
    const messages = {
      success: 'Productos en almacén listados',
      error: 'Ocurrió un error al listar productos en almacén.'
    }

    try {
      const { warehouseProducts } = await fetchRequest(
        dispatch, 
        `${ConfigSite.SERVICE_URL}/warehouse/products/${warehouseId}`, 
        headerRequest, 
        messages, 
        isNeedResponse
      )
      dispatch(setDataStore(FETCH_WAREHOUSE_PRODUCT, warehouseProducts))
    } catch(error) {
      dispatch(errorDataStore(error))
    }
  }
}

export const fetchProductAvailabilityByWarehouse = (productId, isNeedResponse) => {
  return async (dispatch) => {
    const messages = {
      success: 'Disponibilidad de productos por almacén listados',
      error: 'Ocurrió un error al listar disponibilidad de productos por almacén.'
    }

    try {
      return await fetchRequest(
        dispatch, 
        `${ConfigSite.SERVICE_URL}/warehouse/availability/products/${productId}`, 
        headerRequest, 
        messages, 
        isNeedResponse
      )
    } catch(error) {
      dispatch(errorDataStore(error))
    }
  }
}

export const fetchSalesByProduct = (productId, isNeedResponse) => {
  return async (dispatch) => {
    const messages = {
      success: 'Ventas de productos listadas',
      error: 'Ocurrió un error al listar ventas de productos.'
    }

    try {
      return await fetchRequest(
        dispatch, 
        `${ConfigSite.SERVICE_URL}/warehouse/sales/products/${productId}`, 
        headerRequest, 
        messages, 
        isNeedResponse
      )
    } catch(error) {
      dispatch(errorDataStore(error))
    }
  }
}

export const fetchTransfersByProduct = (productId, isNeedResponse) => {
  return async (dispatch) => {
    const messages = {
      success: 'Transferencias de productos listadas',
      error: 'Ocurrió un error al listar transferencias de productos.'
    }

    try {
      return await fetchRequest(
        dispatch, 
        `${ConfigSite.SERVICE_URL}/warehouse/transfers/products/${productId}`, 
        headerRequest, 
        messages, 
        isNeedResponse
      )
    } catch(error) {
      dispatch(errorDataStore(error))
    }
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