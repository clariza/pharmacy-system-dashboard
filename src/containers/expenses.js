import { connect } from 'react-redux';
import { create, edit, fetchAll, remove } from '../actions/expenses';
import { fetchAll as fetchAllReason } from '../actions/reason';
import ExpensesComponent from '../components/expenses-component/expenses-table';

const mapStateToProps = state => {
  return {
    expenses: state.expenses,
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
    onFetchAllExpenses: () => {
      dispatch(fetchAll(false));
    },
    onFeatchAllReason: () => {
      dispatch(fetchAllReason(false));
    },
    onSaveExpenses: (expenses, isNew) => {
      if (isNew) {
        dispatch(create(expenses));
      } else {
        dispatch(edit(expenses));
      }
    }
  };
};

export default connect( mapStateToProps, mapDispatchToProps)(ExpensesComponent);
