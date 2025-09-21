import { connect } from 'react-redux';
import { create, edit, fetchAll, remove } from '../actions/income';
import { fetchAll as fetchAllReason } from '../actions/reason';
import IncomeComponent from '../components/income-component/income-table';

const mapStateToProps = state => {
  return {
    incomes: state.incomes,
    response: state.response,
    reasons: state.reasons,
    loading: state.loading,
    counterRequest: state.counter
  }
};

const mapDispatchToProps = dispatch => {
  return {
    onDelete: id => {
      dispatch(remove(id));
    },
    onFetchAllIncome: () => {
      dispatch(fetchAll(false));
    },
    onFeatchAllReason: () => {
      dispatch(fetchAllReason(false));
    },
    onSaveIncome: (income, isNew) => {
      if (isNew) {
        dispatch(create(income));
      } else {
        dispatch(edit(income));
      }
    }
  };
};

export default connect( mapStateToProps, mapDispatchToProps)(IncomeComponent);
