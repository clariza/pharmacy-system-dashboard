import { connect } from 'react-redux'
import { create, edit, fetchAll, remove } from '../actions/provider'
import ProviderComponent from './../components/provider-component/provider-table'

const mapStateToProps = (state) => {
  // Verificación completa del estado con valores por defecto
  const safeState = state || {};
  const providersState = safeState.providers || {};
  
  return {
    providers: Array.isArray(providersState.data) ? providersState.data : [],
    response: providersState.response || null,
    loading: typeof providersState.loading === 'boolean' ? providersState.loading : false
  }
}

const mapDispatchToProps = dispatch => {
  return {
    onDelete: id => {
      dispatch(remove(id))
    },
    onFetchAllProvider: () => {
      dispatch(fetchAll(false))
    },
    onSaveProvider: (provider, isNew) => {
      if (isNew) {
        dispatch(create(provider))
      } else {
        dispatch(edit(provider))
      }
    }
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(ProviderComponent)