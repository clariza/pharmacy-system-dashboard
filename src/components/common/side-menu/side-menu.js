import React, { useState, useCallback } from "react";
import { Link } from 'react-router-dom';
import { Menu, Layout } from 'antd';
import {
  BarChartOutlined,
  ShoppingCartOutlined,
  ShopOutlined,
  InteractionOutlined,
  CalculatorOutlined,
  SolutionOutlined,
  BookOutlined,
  ShoppingOutlined,
  TeamOutlined
} from '@ant-design/icons';
import ConfigSite from './../../../configSite';
import './side-menu.css';

const { SubMenu } = Menu;
const { Sider } = Layout;

const LOCAL_STORAGE_SIDEMENU_KEY = 'sidemenu_key';
const LOCAL_STORAGE_SIDEMENU_SUBMENU = 'sidemenu_submenu';

const isValidLocalStorageItem = (key) => {
  const item = localStorage.getItem(key);
  return item && item !== null && item !== '';
};

const getDefaultSelectedKeys = () => {
  return isValidLocalStorageItem(LOCAL_STORAGE_SIDEMENU_KEY) 
    ? [localStorage.getItem(LOCAL_STORAGE_SIDEMENU_KEY)] 
    : ['dashboard'];
};

const getDefaultOpenKeys = () => {
  return isValidLocalStorageItem(LOCAL_STORAGE_SIDEMENU_SUBMENU) 
    ? localStorage.getItem(LOCAL_STORAGE_SIDEMENU_SUBMENU).split(',') 
    : [];
};

const SideMenu = () => {
  const [collapsed, setCollapsed] = useState(true);
  const [defaultSelectedKeys] = useState(getDefaultSelectedKeys);
  const [defaultOpenKeys] = useState(getDefaultOpenKeys);

  const onCollapse = useCallback((collapsed) => {
    setCollapsed(collapsed);
  }, []);

  const updateDefaultKeySelected = useCallback((item) => {
    if (item && item.key && item.key !== '') {
      localStorage.setItem(LOCAL_STORAGE_SIDEMENU_KEY, item.key);
    }
  }, []);

  const updateDefaultSubmenuSelected = useCallback((openKeys) => {
    if (openKeys && Array.isArray(openKeys)) {
      localStorage.setItem(LOCAL_STORAGE_SIDEMENU_SUBMENU, openKeys.join(','));
    }
  }, []);

  return (
    <Sider 
      className="app-side-menu" 
      collapsible 
      collapsed={collapsed} 
      onCollapse={onCollapse}
    >
      <Menu
        onOpenChange={updateDefaultSubmenuSelected}
        onSelect={updateDefaultKeySelected}
        defaultSelectedKeys={defaultSelectedKeys}
        defaultOpenKeys={defaultOpenKeys}
        theme="dark"
        mode="inline"
      >
        {/* Important Items */}
        <Menu.Item className="dashboard-menu-item" key="dashboard">
          <BarChartOutlined className="sidebar-menu-icon"/>
          <span>M&eacute;tricas</span>
          <Link to={`${ConfigSite.ROOT_APP}/dashboard`}></Link>
        </Menu.Item>

        <Menu.Item key="new-order" className="new-sale-menu-item">
          <ShoppingCartOutlined className="sidebar-menu-icon" />
          <span>Nueva Venta</span>
          <Link to={`${ConfigSite.ROOT_APP}/sales`}></Link>
        </Menu.Item>

        <Menu.Item key="new-payment" className="new-buy-menu-item">
          <ShopOutlined className="sidebar-menu-icon"/>
          <span>Nueva Compra</span>
          <Link to={`${ConfigSite.ROOT_APP}/buys`}></Link>
        </Menu.Item>

        {/* Inventory */}
        <SubMenu 
          key="inventory" 
          title={
            <span>
              <InteractionOutlined className="sidebar-menu-icon" />
              <span>Inventarios</span>
            </span>
          }
        >
          <Menu.Item key="sales">
            <span>Listado Ventas</span>
            <Link to={`${ConfigSite.ROOT_APP}/sales/list`}></Link>
          </Menu.Item>

          <Menu.Item key="inputs">
            <span>Ingresos (Productos)</span>
            <Link to={`${ConfigSite.ROOT_APP}/inventory/inputs`}></Link>
          </Menu.Item>

          <Menu.Item key="outputs">
            <span>Sal&iacute;das (Productos)</span>
            <Link to={`${ConfigSite.ROOT_APP}/inventory/outputs`}></Link>
          </Menu.Item>

          <Menu.Item key="transfers">
            <span>Transferencias</span>
            <Link to={`${ConfigSite.ROOT_APP}/inventory/transfers`}></Link>
          </Menu.Item>

          <Menu.Item key="kardex">
            <span>Kardex</span>
            <Link to={`${ConfigSite.ROOT_APP}/inventory/kardex`}></Link>
          </Menu.Item>
        </SubMenu>

        {/* Cashflow */}
        <SubMenu 
          key="cashflow" 
          title={
            <span>
              <CalculatorOutlined className="sidebar-menu-icon" />
              <span>Contabilidad</span>
            </span>
          }
        >
          <Menu.Item key="closeCashier">
            <span>Cierre de Caja</span>
            <Link to={`${ConfigSite.ROOT_APP}/close/cashier`}></Link>
          </Menu.Item>
        </SubMenu>

        {/* Clients */}
        <SubMenu 
          key="clients" 
          title={
            <span>
              <SolutionOutlined className="sidebar-menu-icon" />
              <span>Clientes</span>
            </span>
          }
        >
          <Menu.Item key="clientsList">
            <span>Clientes</span>
            <Link to={`${ConfigSite.ROOT_APP}/clients`}></Link>
          </Menu.Item>
          <Menu.Item key="typeClients">
            <span>Tipo Clientes</span>
            <Link to={`${ConfigSite.ROOT_APP}/typeClients`}></Link>
          </Menu.Item>
        </SubMenu>

        {/* Catalogs */}
        <SubMenu 
          key="catalog" 
          title={
            <span>
              <BookOutlined className="sidebar-menu-icon" />
              <span>Cat&aacute;logos</span>
            </span>
          }
        >
          <Menu.Item key="warehouses">
            <span>Almacenes</span>
            <Link to={`${ConfigSite.ROOT_APP}/warehouses`}></Link>
          </Menu.Item>

          <Menu.Item key="categories">
            <span>Categor&iacute;as</span>
            <Link to={`${ConfigSite.ROOT_APP}/categories`}></Link>
          </Menu.Item>

          <Menu.Item key="packing">
            <span>Empaquetados</span>
            <Link to={`${ConfigSite.ROOT_APP}/packings`}></Link>
          </Menu.Item>

          <Menu.Item key="products">
            <span>Items</span>
            <Link to={`${ConfigSite.ROOT_APP}/products`}></Link>
          </Menu.Item>

          <Menu.Item key="marks">
            <span>Líneas</span>
            <Link to={`${ConfigSite.ROOT_APP}/marks`}></Link>
          </Menu.Item>

          <Menu.Item key="units">
            <span>Unidades</span>
            <Link to={`${ConfigSite.ROOT_APP}/units`}></Link>
          </Menu.Item>
        </SubMenu>

        {/* Providers */}
        <SubMenu 
          key="providers" 
          title={
            <span>
              <ShoppingOutlined className="sidebar-menu-icon" />
              <span>Proveedores</span>
            </span>
          }
        >
          <Menu.Item key="enterprises">
            <span>Empresas</span>
            <Link to={`${ConfigSite.ROOT_APP}/providers`}></Link>
          </Menu.Item>
        </SubMenu>

        {/* Users */}
        <SubMenu 
          key="users" 
          title={
            <span>
              <TeamOutlined className="sidebar-menu-icon" />
              <span>Usuarios</span>
            </span>
          }
        >
          <Menu.Item key="statesUsers">
            <span>Estados Usuarios</span>
            <Link to={`${ConfigSite.ROOT_APP}/userStatus`}></Link>
          </Menu.Item>

          <Menu.Item key="permission">
            <span>Permisos</span>
            <Link to={`${ConfigSite.ROOT_APP}/permissions`}></Link>
          </Menu.Item>

          <Menu.Item key="roles">
            <span>Roles</span>
            <Link to={`${ConfigSite.ROOT_APP}/roles`}></Link>
          </Menu.Item>

          <Menu.Item key="usersList">
            <span>Usuarios</span>
            <Link to={`${ConfigSite.ROOT_APP}/users`}></Link>
          </Menu.Item>
        </SubMenu>
      </Menu>
    </Sider>
  );
};

export default SideMenu;