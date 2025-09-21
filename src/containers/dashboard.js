import { connect } from 'react-redux';
import  { 
  fetchIncomingsByBranchAndDate, 
  fetchExpensesByBranchAndDate, 
  fetchAccountsByBranchAndDate,
  fetchSalesByClient,
  fetchSalesByUser,
  fetchSalesByProduct,
  fetchIncomesByMarblingOrder,
  fecthIncomesByGravestoneOrder,
  fetchIncomesByDate,
  fetchExpensesByDate,
  fetchClientAccountDebtByDate,
  fetchPaysByDate,
  fetchExpiredProducts
 } from '../actions/dashboard';

import Dashboard from '../components/dashboard/dashboard';

const mapStateToProps = state => {
  return {
    // incomingsByBranchAndDate: state.dashboard.incoming,
    // expensesByBranchAndDate: state.dashboard.expenses,
    accountingRecordsByBranchAndDate: state.accountingRecordsByBranchAndDate,
    salesByUser: state.salesByUser,
    salesByProduct: state.salesByProduct,
    incomesGravestoneOrder: state.incomesGravestoneOrder,
    incomesMarblingOrder: state.incomesMarblingOrder,
    incomesByDate: state.incomesByDate,
    expensesByDate: state.expensesByDate,
    expired: state.expired,
    clientAccountDebtByDate: state.clientAccountDebtByDate,
    paysByDate: state.paysByDate,
    response: state.response,
    loading: Array.isArray(state.loading) ? false : state.loading 
  }
};

const mapDispatchToProps = dispatch => {
  return {
    onFetchIncomingsByBranchAndDate: (startDate, endDate) => {
      dispatch(fetchIncomingsByBranchAndDate(startDate, endDate));
    },

    onFetchSalesByClient: (startDate, endDate) => {
      dispatch(fetchSalesByClient(startDate, endDate));
    },

    onFetchSalesByUser: (startDate, endDate) => {
      dispatch(fetchSalesByUser(startDate, endDate));
    },

    onFetchSalesByProduct: (startDate, endDate) => {
      dispatch(fetchSalesByProduct(startDate, endDate));
    },

    onFetchExpensesByBranchAndDate: (startDate, endDate) => {
      dispatch(fetchExpensesByBranchAndDate(startDate, endDate));
    },

    onFetchAccountsByBranchAndDate: (startDate, endDate) => {
      dispatch(fetchAccountsByBranchAndDate(startDate, endDate));
    },

    onFetchIncomesByMarblingOrder: (startDate, endDate) => {
      dispatch(fetchIncomesByMarblingOrder(startDate, endDate));
    },

    onFecthIncomesByGravestoneOrder: (startDate, endDate) => {
      dispatch(fecthIncomesByGravestoneOrder(startDate, endDate));
    },

    onFetchIncomesByDate: (startDate, endDate) => {
      dispatch(fetchIncomesByDate(startDate, endDate));
    },

    onFecthExpensesByDate: (startDate, endDate) => {
      dispatch(fetchExpensesByDate(startDate, endDate));
    },

    onFetchClientAccountDebtByDate: (startDate, endDate) => {
      dispatch(fetchClientAccountDebtByDate(startDate, endDate));
    },

    onFetchPaysByDate: (startDate, endDate) => {
      dispatch(fetchPaysByDate(startDate, endDate));
    },

    onFetchExpiredProducts: () => {
      dispatch(fetchExpiredProducts())
    }
  };
};

export default connect( mapStateToProps, mapDispatchToProps)(Dashboard);
