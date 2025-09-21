import { 
  FETCH_ACCOUNT_COLLECTED_BRANCH_DATE, 
  FETCH_ACCOUNT_RECEIVABLE_BRANCH_DATE, 
  FETCH_ACCOUNTS_BRANCH_DATE,
  FETCH_SALES_BY_CLIENT,
  FETCH_SALES_BY_USER,
  FETCH_SALES_BY_PRODUCT,
  FETCH_INCOMES_MARBLING_ORDER,
  FETCH_INCOMES_GRAVESTONE_ORDER,
  FETCH_ACCOUNT_INCOMES_DATE,
  FETCH_ACCOUNT_EXPENSES_DATE,
  FETCH_CLIENT_ACCOUNT_DEBT_DATE,
  FETCH_PAYS_DATE,
  FETCH_EXPIRED } from './actionsTypes';
import { fetchRequest, setDataStore, errorDataStore } from './request';

import ConfigSite from './../configSite';

const ACCESS_TOKEN = localStorage.getItem('accessToken')
const apiUrl = `${ConfigSite.SERVICE_URL}`;
const headerRequest = { headers: {"Authorization" : `Bearer ${ACCESS_TOKEN}`} };

export const fetchIncomingsByBranchAndDate = (startDate, endDate) => {
  return (dispatch) => {
    let messages = { success: '', error: '' };

    fetchRequest(dispatch, `${apiUrl}/accountingRecords/warehouses/collected/${startDate}/${endDate}`, headerRequest, messages, false)
      .then(result => dispatch(setDataStore(FETCH_ACCOUNT_COLLECTED_BRANCH_DATE, Array.isArray(result) ? result : [])))
      .catch(error => dispatch(errorDataStore(error)));
  };
};

export const fetchExpensesByBranchAndDate = (startDate, endDate) => {
  return (dispatch) => {
    let messages = { success: '', error: '' };

    fetchRequest(dispatch, `${apiUrl}/accountingRecords/warehouses/receivable/${startDate}/${endDate}`, headerRequest, messages, false)
      .then(result => dispatch(setDataStore(FETCH_ACCOUNT_RECEIVABLE_BRANCH_DATE, Array.isArray(result) ? result : [])))
      .catch(error => dispatch(errorDataStore(error)));
  };
};

export const fetchAccountsByBranchAndDate = (startDate, endDate) => {
  return async (dispatch) => {
    const messages = { success: '', error: 'No se logro cargar Compras / Ventas' };

    try {
      const { accountingRecordsByBranchAndDate } = await fetchRequest(dispatch, `${apiUrl}/accountingRecords/warehouses/${startDate}/${endDate}`, headerRequest, messages, false)
      dispatch(setDataStore(FETCH_ACCOUNTS_BRANCH_DATE, accountingRecordsByBranchAndDate))
    } catch(error) {
      dispatch(errorDataStore(error))
    }
  }
}

export const fetchSalesByClient = (startDate, endDate) => {
  return async (dispatch) => {
    const messages = { success: '', error: 'No se logro cargar ventas por sucursal' };

    try {
      const { salesByClient } = await fetchRequest(dispatch, `${apiUrl}/sales/clients/${startDate}/${endDate}`, headerRequest, messages, false)
      dispatch(setDataStore(FETCH_SALES_BY_CLIENT, salesByClient))
    } catch(error) {
      dispatch(errorDataStore(error))
    }
  }
}

export const fetchSalesByUser = (startDate, endDate) => {
  return async (dispatch) => {
    const messages = { success: '', error: 'No se logro cargar ventas por usuario' };

    try {
      const { salesByUser } = await fetchRequest(dispatch, `${apiUrl}/sales/users/${startDate}/${endDate}`, headerRequest, messages, false)
      dispatch(setDataStore(FETCH_SALES_BY_USER, salesByUser))
    } catch(error) {
      dispatch(errorDataStore(error))
    }
  }
}

export const fetchSalesByProduct = (startDate, endDate) => {
  return async (dispatch) => {
    const messages = { success: '', error: 'No se logro cargar ventas por producto' }

    try {
      const { salesByProduct } = await fetchRequest(dispatch, `${apiUrl}/sales/products/${startDate}/${endDate}`, headerRequest, messages, false)
      dispatch(setDataStore(FETCH_SALES_BY_PRODUCT, salesByProduct))
    } catch(error) {
      dispatch(errorDataStore(error))
    }
  }
}

export const fetchIncomesByMarblingOrder = (startDate, endDate) => {
  return (dispatch) => {
    let messages = { success: '', error: '' };

    fetchRequest(dispatch, `${apiUrl}/payments/clients/${startDate}/${endDate}`, headerRequest, messages, false)
      .then(result => dispatch(setDataStore(FETCH_INCOMES_MARBLING_ORDER, Array.isArray(result) ? result : [])))
      .catch(error => dispatch(errorDataStore(error)));
  };
};

export const fecthIncomesByGravestoneOrder = (startDate, endDate) => {
  return (dispatch) => {
    let messages = { success: '', error: '' };

    fetchRequest(dispatch, `${apiUrl}/payments/products/${startDate}/${endDate}`, headerRequest, messages, false)
      .then(result => dispatch(setDataStore(FETCH_INCOMES_GRAVESTONE_ORDER, Array.isArray(result) ? result : [])))
      .catch(error => dispatch(errorDataStore(error)));
  };
};

export const fetchIncomesByDate = (startDate, endDate) => {
  return async (dispatch) => {
    const messages = { success: '', error: 'No se logro obtener ingresos por fecha' }

    try {
      const { incomes } = await fetchRequest(dispatch, `${apiUrl}/accountingRecords/incomes/${startDate}/${endDate}`, headerRequest, messages, false)
      dispatch(setDataStore(FETCH_ACCOUNT_INCOMES_DATE, incomes))
    } catch(error) {
      dispatch(errorDataStore(error))
    }
  }
}

export const fetchExpensesByDate = (startDate, endDate) => {
  return async (dispatch) => {
    const messages = { success: '', error: '' }

    try {
      const { expenses } = await fetchRequest(dispatch, `${apiUrl}/accountingRecords/expenses/${startDate}/${endDate}`, headerRequest, messages, false)
      dispatch(setDataStore(FETCH_ACCOUNT_EXPENSES_DATE, expenses))
    } catch(error) {
      dispatch(errorDataStore(error))
    }
  }
}

export const fetchClientAccountDebtByDate = (startDate, endDate) => {
  return async (dispatch) => {
    const messages = { success: '', error: '' };

    try {
      const { clientDebt } = await fetchRequest(dispatch, `${apiUrl}/clientAccounts/debts/${startDate}/${endDate}`, headerRequest, messages, false)
      dispatch(setDataStore(FETCH_CLIENT_ACCOUNT_DEBT_DATE, clientDebt))
    } catch(error) {
      dispatch(errorDataStore(error))
    }
  }
}

export const fetchPaysByDate = (startDate, endDate) => {
  return (dispatch) => {
    let messages = { success: '', error: '' };

    fetchRequest(dispatch, `${apiUrl}/payments/${startDate}/${endDate}`, headerRequest, messages, false)
      .then(result => dispatch(setDataStore(FETCH_PAYS_DATE, Array.isArray(result) ? result : [])))
      .catch(error => dispatch(errorDataStore(error)));
  };
};

export const fetchExpiredProducts = () => {
  return async (dispatch) => {
    const messages = { success: '', error: '' }

    try {
      const { expired } = await fetchRequest(dispatch, `${apiUrl}/expired`, headerRequest, messages, false)
      dispatch(setDataStore(FETCH_EXPIRED, expired))
    } catch(error) {
      dispatch(errorDataStore(error))
    }
  }
}
