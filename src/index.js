import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import './index.css';
import App from './App';
import configureStore from './configStore';
import { ConfigProvider } from 'antd';
import esEs from 'antd/locale/es_ES';
import ConfigSite from './configSite';

const store = configureStore();

// Handle development authentication parameters
if (process.env.NODE_ENV !== 'production') {
  const handleAuthParams = () => {
    const queryString = window.location.search;
    
    if (queryString.includes('user') && queryString.includes('accessToken')) {
      const urlParams = new URLSearchParams(queryString);
      const user = urlParams.get('user');
      const accessToken = urlParams.get('accessToken');
      
      if (user && accessToken) {
        localStorage.setItem('user', user);
        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', accessToken);
        localStorage.setItem('refreshTokenUrl', ConfigSite.REFRESH_TOKEN_URL);
        
        // Clear URL parameters without refresh
        const newURL = window.location.href.split("?")[0];
        window.history.pushState('object', document.title, newURL);
        
        // Clean default selection items on sidebar
        localStorage.removeItem('sidemenu_submenu');
        localStorage.removeItem('sidemenu_key');
        
        // Reload to apply changes
        window.location.reload();
      }
    }
  };
  
  handleAuthParams();
}

const Root = () => (
  <Provider store={store}>
    <ConfigProvider locale={esEs}>
      <App />
    </ConfigProvider>
  </Provider>
);

// Get root element
const container = document.getElementById('root');

// Check if container exists
if (!container) {
  throw new Error('Root element not found');
}

// Create root and render app
const root = createRoot(container);
root.render(<Root />);