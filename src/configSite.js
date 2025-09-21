let userParsed = null;
try {
  userParsed = JSON.parse(localStorage.getItem('user') || 'null');
} catch (e) {
  console.error('Error parsing user from localStorage:', e);
  userParsed = null;
}

const ConfigSite = {
  ROOT_APP: '/erp',
  ACCESS_TOKEN: localStorage.getItem('accessToken'),
  USER: userParsed
};

// Production
if (process.env.NODE_ENV === 'production') {
  
  ConfigSite['SERVICE_URL'] = 'https://darkslategray-lion-273794.hostingersite.com/api';
  ConfigSite['LOGIN_URL'] = 'https://login-pharmacy.miquna.com';
  ConfigSite['REFRESH_TOKEN_URL'] = 'https://darkslategray-lion-273794.hostingersite.com/api/refresh';
  // ConfigSite['SERVICE_URL'] = 'https://raphasoft.com/services/public/api';
  // ConfigSite['LOGIN_URL'] = 'https://raphasoft.com/login';
  // ConfigSite['REFRESH_TOKEN_URL'] = 'https://raphasoft.com/services/public/api/refresh';
}

// Development
if (process.env.NODE_ENV !== 'production') {
  ConfigSite['SERVICE_URL'] = 'http://localhost:8000/api';
  ConfigSite['LOGIN_URL'] = 'http://localhost:3000';
  ConfigSite['REFRESH_TOKEN_URL'] = 'http://localhost:8000/api/refresh';
}

export default ConfigSite;
