import { FETCH_ACCOUNT_COLLECTED_BRANCH_DATE, 
  FETCH_ACCOUNT_RECEIVABLE_BRANCH_DATE, 
  FETCH_ACCOUNTS_BRANCH_DATE, 
  FETCH_SALES_BY_CLIENT, 
  FETCH_SALES_BY_USER, 
  FETCH_SALES_BY_PRODUCT,
  FETCH_INCOMES_GRAVESTONE_ORDER,
  FETCH_INCOMES_MARBLING_ORDER,
  FETCH_ACCOUNT_INCOMES_DATE,
  FETCH_ACCOUNT_EXPENSES_DATE,
  FETCH_CLIENT_ACCOUNT_DEBT_DATE,
  FETCH_PAYS_DATE,
  FETCH_EXPIRED
 } from "../actions/actionsTypes";

export const accountingRecordsByBranchAndDate = (state = [], action) => {
  switch (action.type) {
    case FETCH_ACCOUNT_COLLECTED_BRANCH_DATE: {
      return { incoming: action.payload }
    }
    case FETCH_ACCOUNT_RECEIVABLE_BRANCH_DATE: {
      return { expenses: action.payload }
    }
    case FETCH_ACCOUNTS_BRANCH_DATE: {
      return action.payload 
    }
    default: {
      return state;
    }
  }
};

export const salesByClient = (state = [], action) => {
  switch (action.type) {
    case FETCH_SALES_BY_CLIENT: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export const salesByUser = (state = [], action) => {
  switch (action.type) {
    case FETCH_SALES_BY_USER: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export const salesByProduct = (state = [], action) => {
  switch (action.type) {
    case FETCH_SALES_BY_PRODUCT: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export const incomesGravestoneOrder = (state = [], action) => {
  switch (action.type) {
    case FETCH_INCOMES_GRAVESTONE_ORDER: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export const incomesMarblingOrder = (state = [], action) => {
  switch (action.type) {
    case FETCH_INCOMES_MARBLING_ORDER: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export const incomesByDate = (state = [], action) => {
  switch (action.type) {
    case FETCH_ACCOUNT_INCOMES_DATE: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export const expensesByDate = (state = [], action) => {
  switch (action.type) {
    case FETCH_ACCOUNT_EXPENSES_DATE: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export const clientAccountDebtByDate = (state = [], action) => {
  switch (action.type) {
    case FETCH_CLIENT_ACCOUNT_DEBT_DATE: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export const paysByDate = (state = [], action) => {
  switch (action.type) {
    case FETCH_PAYS_DATE: {
      return action.payload
    }
    default: {
      return state;
    }
  }
};

export const expired = (state = [], action) => {
  switch (action.type) {
    case FETCH_EXPIRED: {
      return action.payload
    }
    default: {
      return state;
    }
  }
}
