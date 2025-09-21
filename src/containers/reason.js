import { connect } from 'react-redux';
import { create, edit, fetchAll, remove } from '../actions/reason';
import ReasonComponent from '../components/reason-component/reason-table';

const mapStateToProps = state => {
  return {
    reasons: state.reasons,
    response: state.response,
    loading: state.loading
  }
};

const mapDispatchToProps = dispatch => {
  return {
    onDelete: id => {
      dispatch(remove(id));
    },
    onFetchAllReason: () => {
      dispatch(fetchAll(false));
    },
    onSaveReason: (reason, isNew) => {
      if (isNew) {
        dispatch(create(reason));
      } else {
        dispatch(edit(reason));
      }
    }
  };
};

export default connect( mapStateToProps, mapDispatchToProps)(ReasonComponent);
