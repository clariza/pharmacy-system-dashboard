import { combineReducers } from "redux";
import response from "./request";
import loading from "./loading";
import counter from "./counter";

// Custom reducers
import accountsCollected from "./accounts-collected";
import accountsReceivable from "./accounts-receivable";
import clients from "./client";
import expenses from "./expenses";
import providers from "./provider";
import incomes from "./income";

import sales from './sale'

import deliveryOrders from "./delivery-order";
import payments from "./payment";
import products from "./product";
import categories from "./category";
import { inputs, uniqueInputProducts, queryInputs } from "./inventory-input";
import { outputs, queryOutputs, salesByWarehouse } from "./inventory-output";
import closeCashiers from "./close-cashier";
import kardex from "./inventory-kardex";
import transfers from "./inventory-transfers";
import reasons from "./reason";
import statusUsers from "./status-user";
import typeClients from "./type-client";
import typeUsers from "./type-user";
import units from "./unit";
import users from "./user";
import invoices from "./invoice";
import invoiceConfigs from "./invoice-config";
import permissions from "./permission";
import roles from "./role";
import resources from "./resource";
import packings from "./packing"
import marks from "./mark"
import warehouses from "./warehouse"
import settings from "./setting"
import warehouseProducts from "./warehouse-product"
import {
  accountingRecordsByBranchAndDate,
  salesByClient,
  salesByUser,
  salesByProduct,
  incomesGravestoneOrder,
  incomesMarblingOrder,
  incomesByDate,
  expensesByDate,
  clientAccountDebtByDate,
  paysByDate,
  expired
 } from "./dashboard";

export default combineReducers({ 
  response,
  loading,
  counter,
  accountsCollected,
  accountsReceivable,
  accountingRecordsByBranchAndDate,
  incomesByDate,
  expensesByDate,
  salesByClient,
  salesByUser,
  salesByProduct,
  incomesGravestoneOrder,
  incomesMarblingOrder,
  clientAccountDebtByDate,
  paysByDate,
  clients,
  deliveryOrders,
  expenses, 
  expired,
  providers,
  incomes, 
  payments,
  products,
  categories,
  inputs,
  outputs,
  queryOutputs,
  kardex,
  transfers,
  uniqueInputProducts,
  queryInputs,
  reasons,
  statusUsers,
  settings,
  typeClients,
  typeUsers,
  units,
  users,
  permissions,
  invoices,
  invoiceConfigs,
  roles,
  resources,
  sales,
  packings,
  marks,
  warehouses,
  warehouseProducts,
  salesByWarehouse,
  closeCashiers
})
