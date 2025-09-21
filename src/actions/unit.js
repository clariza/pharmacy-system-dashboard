// src/store/unitSlice.js
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { postRequest, patchRequest, deleteRequest, fetchRequest } from './request'
import ConfigSite from './../configSite'

const ACCESS_TOKEN = localStorage.getItem('accessToken')
const apiUrl = `${ConfigSite.SERVICE_URL}/units`
const headerRequest = { headers: { "Authorization": `Bearer ${ACCESS_TOKEN}` } }

// --- Async Thunks con los nombres originales --- //
export const create = createAsyncThunk(
  'units/create',
  async (item, { rejectWithValue }) => {
    const messages = {
      success: 'Unidad ha sido creada satisfactoriamente!',
      error: 'Ocurrió un error al crear Unidad.'
    }
    try {
      const { unit } = await postRequest(null, `${apiUrl}`, item, headerRequest, messages)
      return unit
    } catch (error) {
      return rejectWithValue(error)
    }
  }
)

export const edit = createAsyncThunk(
  'units/edit',
  async (item, { rejectWithValue }) => {
    const messages = {
      success: 'Unidad ha sido actualizada satisfactoriamente!',
      error: 'Ocurrió un error al actualizar Unidad.'
    }
    try {
      const { unit } = await patchRequest(null, `${apiUrl}/${item.id}`, item, headerRequest, messages)
      return unit
    } catch (error) {
      return rejectWithValue(error)
    }
  }
)

export const remove = createAsyncThunk(
  'units/remove',
  async (id, { rejectWithValue }) => {
    const messages = {
      success: 'Unidad eliminada satisfactoriamente!',
      error: 'Ocurrió un error al eliminar Unidad.'
    }
    try {
      await deleteRequest(null, `${apiUrl}/${id}`, headerRequest, messages)
      return { id }
    } catch (error) {
      return rejectWithValue(error)
    }
  }
)

export const fetchAll = createAsyncThunk(
  'units/fetchAll',
  async (isNeedResponse, { rejectWithValue }) => {
    const messages = {
      success: 'Unidades listadas',
      error: 'Ocurrió un error al listar Unidades.'
    }
    try {
      const { units } = await fetchRequest(null, `${apiUrl}/`, headerRequest, messages, isNeedResponse)
      return units
    } catch (error) {
      return rejectWithValue(error)
    }
  }
)

// --- Slice --- //
const unitSlice = createSlice({
  name: 'units',
  initialState: {
    data: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Create
      .addCase(create.pending, (state) => { state.loading = true })
      .addCase(create.fulfilled, (state, action) => {
        state.loading = false
        state.data.push(action.payload)
      })
      .addCase(create.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Edit
      .addCase(edit.fulfilled, (state, action) => {
        const idx = state.data.findIndex(u => u.id === action.payload.id)
        if (idx >= 0) state.data[idx] = action.payload
      })
      // Remove
      .addCase(remove.fulfilled, (state, action) => {
        state.data = state.data.filter(u => u.id !== action.payload.id)
      })
      // Fetch
      .addCase(fetchAll.fulfilled, (state, action) => {
        state.data = action.payload
      })
  }
})

export default unitSlice.reducer
