import { connect } from 'react-redux'
import { create, edit, fetchAll, remove } from '../actions/packing'
import PackingComponent from '../components/packing-component/PackingTable'

const mapStateToProps = state => {
  return {
    packings: state.packings,
    response: state.response,
    loading: state.loading
  }
}

const mapDispatchToProps = dispatch => {
  return {
    onDelete: id => {
      dispatch(remove(id));
    },
    onFetchAllPacking: () => {
      dispatch(fetchAll(false));
    },
    onSavePacking: (packing, isNew) => {
      if (isNew) {
        dispatch(create(packing))
      } else {
        dispatch(edit(packing))
      }
    }
  }
}

export default connect( mapStateToProps, mapDispatchToProps)(PackingComponent)
