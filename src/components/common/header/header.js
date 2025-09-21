import React, { useState, useEffect } from "react";
import { Menu, Badge, Modal, Button, Tooltip } from 'antd';
import { 
  ReadFilled, 
  NotificationFilled, 
  WarningTwoTone, 
  DeleteFilled, 
  UserOutlined, 
  SolutionOutlined, 
  SettingOutlined, 
  PoweroffOutlined 
} from '@ant-design/icons';
import { Link } from 'react-router-dom';
import './header.css';
import esES from './../../../assets/i18n/es_ES.json';
import ConfigSite from './../../../configSite';

const { SubMenu } = Menu;
const { confirm } = Modal;

const shorcuts = [];

const HeaderApp = (props) => {
  const [notificationCounter, setNotificationCounter] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const [enterpriseName, setEnterpriseName] = useState({
    part1: 'Pharmacy',
    part2: 'System'
  });

  useEffect(() => {
    props.onFetchAllSettings();
  }, [props.onFetchAllSettings]);

  useEffect(() => {
    formatEnterpriseName(props.settings);
  }, [props.settings]);

  useEffect(() => {
    updateNotifications(props.response);
  }, [props.response]);

  const updateNotifications = (response) => {
    if (response && response.status && response.status === 500) {
      setNotificationCounter(prevCounter => prevCounter + 1);
      setNotifications(prevNotifications => [...prevNotifications, response.message]);
    }
  };

  const handleMenuClick = (e) => {
    switch(e.key) {
      case 'clear':
        setNotificationCounter(0);
        setNotifications([]);
        break;
      case 'logout':
        showLogoutConfirm(props.onLogout);
        break;
      case 'settings':
        break;
      default:
        break;
    }
  };

  const formatEnterpriseName = (settings) => {
    const setting = settings.find(s => s.name === 'enterpriseName');
    const fullname = setting ? setting.value : '';

    if (typeof fullname === 'string' && fullname.length > 0 ) {
      const parts = fullname.split(' ');
      if (parts.length > 1) {
        const part1 = parts.shift();
        const part2 = parts.join(' ');
        setEnterpriseName({ part1, part2 });
      } else {
        setEnterpriseName({ part1: 'Farmacia', part2: fullname });
      }
    }
  };

  const showLogoutConfirm = (logoutOperation) => {
    confirm({
      title: esES.HEADER.LOGOUT_CONFIRMATION.TITLE,
      content: esES.HEADER.LOGOUT_CONFIRMATION.CONTENT,
      okText: esES.HEADER.LOGOUT_CONFIRMATION.OK,
      okType: 'warning',
      cancelText: esES.HEADER.LOGOUT_CONFIRMATION.CANCEL,
      onOk() {
        logoutOperation();
      },
      onCancel() {
        console.log('Cancel Logout');
      },
    });
  };

  const menuItems = [
    {
      key: 'vademecum',
      label: (
        <SubMenu title={<span><ReadFilled /></span>}>
          <Menu.Item key="clear">
            <a target="_blank" rel="noopener noreferrer" href="https://www.medicamentos.bo/">
              Vademecum
            </a>
          </Menu.Item>
        </SubMenu>
      )
    },
    {
      key: 'notifications',
      label: (
        <SubMenu title={
          <span>
            <Badge count={notificationCounter} style={{ borderColor: '#001529' }} >
              <NotificationFilled />
            </Badge>
          </span>
        }>
          {notifications.map((notification, index) => 
            <Menu.Item key={`notif-${index}`}>
              <WarningTwoTone twoToneColor="#ff4d4f" />
              {notification}
            </Menu.Item>
          )}
          <Menu.Item key="clear">
            <DeleteFilled />
            {esES.HEADER.CLEAR_NOTIFICATIONS}
          </Menu.Item>
        </SubMenu>
      )
    },
    {
      key: 'user',
      label: (
        <SubMenu title={<span><UserOutlined /></span>}>
          <Menu.Item key="profile">
            <SolutionOutlined />
            {esES.HEADER.BUTTONS.PROFILE}
            <Link to={`${ConfigSite.ROOT_APP}/profile`}></Link>
          </Menu.Item>
          <Menu.Item key="settings">
            <SettingOutlined />
            {esES.HEADER.BUTTONS.SETTINGS}
            <Link to={`${ConfigSite.ROOT_APP}/settings`}></Link>
          </Menu.Item>
          <Menu.Item key="logout">
            <PoweroffOutlined />
            {esES.HEADER.BUTTONS.EXIT}
          </Menu.Item>
        </SubMenu>
      )
    }
  ];

  return (
    <div className="app-header" style={{ backgroundColor: '#001529' }}>
      <div className="logo">
        <label className="title">{enterpriseName.part1}</label>
        <label className="subtitle">{enterpriseName.part2}</label>
      </div>
      <div className="shorcuts-header">
        {shorcuts.map( shorcut =>
          <Tooltip key={shorcut.key} placement="bottom" title={shorcut.description}>
            <Link to={shorcut.link}>
              <Button style={{ color: '#fff', backgroundColor: shorcut.color, borderColor: shorcut.color}} icon={shorcut.icon}>{shorcut.title}</Button>
            </Link>
          </Tooltip>
        )}
      </div>
      <Menu 
        mode="horizontal" 
        theme="dark" 
        onClick={handleMenuClick}
        items={menuItems}
        style={{ 
          justifyContent: 'flex-end',
          backgroundColor: 'transparent',
          borderBottom: 'none'
        }}
      />
    </div>
  );
};

export default HeaderApp;