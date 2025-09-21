import { connect } from 'react-redux';
import { create, edit, fetchAll, remove } from '../actions/unit';
import UnitComponent from '../components/unit-component/unit-table';

const mapStateToProps = state => {
  return {
    units: state.units,
    response: state.response,
    loading: state.loading
  }
};

const mapDispatchToProps = dispatch => {
  return {
    onDelete: id => {
      dispatch(remove(id));
    },
    onFetchAllUnit: () => {
      dispatch(fetchAll(false));
    },
    onSaveUnit: (unit, isNew) => {
      if (isNew) {
        dispatch(create(unit));
      } else {
        dispatch(edit(unit));
      }
    }
  };
};

export default connect( mapStateToProps, mapDispatchToProps)(UnitComponent);
