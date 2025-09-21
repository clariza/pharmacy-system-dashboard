import { connect } from 'react-redux'
import { create, edit, fetchAll, remove } from '../actions/category'
import CategoryComponent from '../components/category-component/category-table'

const mapStateToProps = state => {
  return {
    categories: state.categories,
    response: state.response,
    loading: state.loading
  }
}

const mapDispatchToProps = dispatch => {
  return {
    onDelete: id => {
      dispatch(remove(id))
    },
    onFetchAllCategory: () => {
      dispatch(fetchAll(false))
    },
    onSaveCategory: (category, isNew) => {
      if (isNew) {
        dispatch(create(category))
      } else {
        dispatch(edit(category))
      }
    }
  }
}

export default connect( mapStateToProps, mapDispatchToProps)(CategoryComponent)
