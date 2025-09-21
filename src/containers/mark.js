import { connect } from 'react-redux'
import { create, edit, fetchAll, remove } from '../actions/mark'
import MarkComponent from '../components/mark-component/MarkTable'

const mapStateToProps = state => {
  return {
    marks: state.marks,
    response: state.response,
    loading: state.loading
  }
}

const mapDispatchToProps = dispatch => {
  return {
    onDelete: id => {
      dispatch(remove(id));
    },
    onFetchAllMark: () => {
      dispatch(fetchAll(false));
    },
    onSaveMark: (mark, isNew) => {
      if (isNew) {
        dispatch(create(mark))
      } else {
        dispatch(edit(mark))
      }
    }
  }
}

export default connect( mapStateToProps, mapDispatchToProps)(MarkComponent)
