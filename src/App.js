import React from 'react';
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import { Layout } from 'antd';
import SideMenu from './components/common/side-menu/side-menu';
import FooterApp from './components/common/footer/footer';
import PageNotFound from './components/common/page-not-found';
import NotAuthorized from './components/common/not-authorized';
import ErrorBoundary from './components/common/error-boundary';
import ContainerDashboard from './containers/dashboard';
import ContainerHeader from './containers/header';
import ContainerAccountCollected from './containers/accounts-collected';
import ContainerAccountReceivable from './containers/accounts-receivable';
import ContainerProvider from './containers/provider';
import ContainerCloseCashier from './containers/close-cashier';
import ContainerIncome from './containers/income';
import ContainerExpenses from './containers/expenses';
import ContainerSale from './containers/sale';
import ContainerSaleTable from './containers/saleTable';
import ContainerBuy from './containers/buy';
import ContainerPayment from './containers/payment';
import ContainerPaymentNew from './containers/paymentNew';
import ContainerProduct from './containers/product';
import ContainerCategory from './containers/category';
import ContainerInventoryInput from './containers/inventory-input';
import ContainerInventoryOutput from './containers/inventory-output';
import ContainerInventoryKardex from './containers/inventory-kardex';
import ContainerInventoryTransfer from './containers/inventory-transfer';
import ContainerReason from './containers/reason';
import ContainerStateUser from './containers/status-user';
import ContainerClient from './containers/client';
import ContainerTypeClient from './containers/type-client';
// import ContainerTypeUser from './containers/type-user';
// import ContainerResource from './containers/resource';
import ContainerSettings from './containers/setting';
import ContainerUser from './containers/user';
import ContainerUnit from './containers/unit';
import ContainerPacking from './containers/packing';
import ContainerMark from './containers/mark';
import ContainerWarehouse from './containers/warehouse';
import ContainerInvoice from './containers/invoice';
import ContainerInvoiceConfig from './containers/invoiceConfig';
import ContainerProfile from './containers/profile';
import ContainerPermission from './containers/permission';
import ContainerRole from './containers/role';
import ConfigSite from './configSite';
import Auth from './auth';
import './App.css';

const { Content } = Layout;

const App = () => {
  return (
    <div className="app-container">
      <BrowserRouter>
        <ContainerHeader />
        <Layout className="main-layout">
          <SideMenu />
           <Layout className="content-area">
          <Content className="main-content">
            <ErrorBoundary>
              <Routes>
                {/* Accounting Routes */}
                <Route 
                  path={`${ConfigSite.ROOT_APP}/bills/collected`} 
                  element={<ContainerAccountCollected />} 
                />
                <Route 
                  path={`${ConfigSite.ROOT_APP}/bills/receivable`} 
                  element={<ContainerAccountReceivable />} 
                />
                <Route 
                  path={`${ConfigSite.ROOT_APP}/close/cashier`} 
                  element={<ContainerCloseCashier />} 
                />
                <Route 
                  path={`${ConfigSite.ROOT_APP}/incomes`} 
                  element={<ContainerIncome />} 
                />
                <Route 
                  path={`${ConfigSite.ROOT_APP}/expenses`} 
                  element={<ContainerExpenses />} 
                />
                <Route 
                  path={`${ConfigSite.ROOT_APP}/reasons`} 
                  element={<ContainerReason />} 
                />

                {/* Orders Routes */}
                <Route 
                  path={`${ConfigSite.ROOT_APP}/sales`} 
                  element={<ContainerSale />} 
                />
                <Route 
                  path={`${ConfigSite.ROOT_APP}/sales/list`} 
                  element={<ContainerSaleTable />} 
                />
                <Route 
                  path={`${ConfigSite.ROOT_APP}/buys`} 
                  element={<ContainerBuy />} 
                />
                <Route 
                  path={`${ConfigSite.ROOT_APP}/products`} 
                  element={<ContainerProduct />} 
                />
                <Route 
                  path={`${ConfigSite.ROOT_APP}/categories`} 
                  element={<ContainerCategory />} 
                />

                {/* Inventory Routes */}
                <Route 
                  path={`${ConfigSite.ROOT_APP}/inventory/inputs`} 
                  element={<ContainerInventoryInput />} 
                />
                <Route 
                  path={`${ConfigSite.ROOT_APP}/inventory/outputs`} 
                  element={<ContainerInventoryOutput />} 
                />
                <Route 
                  path={`${ConfigSite.ROOT_APP}/inventory/kardex`} 
                  element={<ContainerInventoryKardex />} 
                />
                <Route 
                  path={`${ConfigSite.ROOT_APP}/inventory/transfers`} 
                  element={<ContainerInventoryTransfer />} 
                />

                {/* Clients Routes */}
                <Route 
                  path={`${ConfigSite.ROOT_APP}/clients`} 
                  element={<ContainerClient />} 
                />
                <Route 
                  path={`${ConfigSite.ROOT_APP}/typeClients`} 
                  element={<ContainerTypeClient />} 
                />

                {/* Payments Routes */}
                <Route 
                  path={`${ConfigSite.ROOT_APP}/payments`} 
                  element={<ContainerPayment />} 
                />
                <Route 
                  path={`${ConfigSite.ROOT_APP}/payments/new`} 
                  element={<ContainerPaymentNew />} 
                />

                {/* Users Routes */}
                <Route 
                  path={`${ConfigSite.ROOT_APP}/userStatus`} 
                  element={<ContainerStateUser />} 
                />
                <Route 
                  path={`${ConfigSite.ROOT_APP}/users`} 
                  element={<ContainerUser />} 
                />
                <Route 
                  path={`${ConfigSite.ROOT_APP}/roles`} 
                  element={<ContainerRole />} 
                />
                {/* 
                <Route 
                  path={`${ConfigSite.ROOT_APP}/typeUsers`} 
                  element={<ContainerTypeUser />} 
                />
                <Route 
                  path={`${ConfigSite.ROOT_APP}/resources`} 
                  element={<ContainerResource />} 
                />
                */}

                {/* Permissions Routes */}
                <Route 
                  path={`${ConfigSite.ROOT_APP}/permissions`} 
                  element={<ContainerPermission />} 
                />

                {/* Settings Routes */}
                <Route 
                  path={`${ConfigSite.ROOT_APP}/settings`} 
                  element={<ContainerSettings />} 
                />

                {/* Catalogs Routes */}
                <Route 
                  path={`${ConfigSite.ROOT_APP}/providers`} 
                  element={<ContainerProvider />} 
                />
                <Route 
                  path={`${ConfigSite.ROOT_APP}/units`} 
                  element={<ContainerUnit />} 
                />
                <Route 
                  path={`${ConfigSite.ROOT_APP}/packings`} 
                  element={<ContainerPacking />} 
                />
                <Route 
                  path={`${ConfigSite.ROOT_APP}/marks`} 
                  element={<ContainerMark />} 
                />
                <Route 
                  path={`${ConfigSite.ROOT_APP}/warehouses`} 
                  element={<ContainerWarehouse />} 
                />

                {/* Dashboard Routes */}
                <Route 
                  path={`${ConfigSite.ROOT_APP}/dashboard`} 
                  element={<ContainerDashboard />} 
                />

                {/* Bills Routes */}
                <Route 
                  path={`${ConfigSite.ROOT_APP}/printedInvoices`} 
                  element={<ContainerInvoice />} 
                />
                <Route 
                  path={`${ConfigSite.ROOT_APP}/invoiceConfigs`} 
                  element={<ContainerInvoiceConfig />} 
                />

                {/* Profile Route */}
                <Route 
                  path={`${ConfigSite.ROOT_APP}/profile`} 
                  element={<ContainerProfile />} 
                />

                {/* Default Redirects */}
                <Route 
                  path={`${ConfigSite.ROOT_APP}/`} 
                  element={<Navigate to={`${ConfigSite.ROOT_APP}/dashboard`} replace />} 
                />
                <Route 
                  path="/" 
                  element={<Navigate to={`${ConfigSite.ROOT_APP}/dashboard`} replace />} 
                />

                {/* Catch-all Routes */}
                <Route 
                  path="*" 
                  element={<PageNotFound />} 
                />
              </Routes>
            </ErrorBoundary>
          </Content>
          <FooterApp />
          </Layout>
        </Layout>
      </BrowserRouter>
    </div>
      
    
  );
};

export default App;