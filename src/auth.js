import { jwtDecode } from 'jwt-decode';

// Utility functions for safe storage access
const getFromStorage = (key) => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return localStorage.getItem(key);
    }
    return null;
  } catch (error) {
    console.warn(`Error accessing localStorage for key "${key}":`, error);
    return null;
  }
};

const setToStorage = (key, value) => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(key, value);
      return true;
    }
    return false;
  } catch (error) {
    console.warn(`Error setting localStorage for key "${key}":`, error);
    return false;
  }
};

const removeFromStorage = (key) => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem(key);
      return true;
    }
    return false;
  } catch (error) {
    console.warn(`Error removing from localStorage for key "${key}":`, error);
    return false;
  }
};

const parseJSONFromStorage = (key) => {
  try {
    const item = getFromStorage(key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.warn(`Error parsing JSON from localStorage for key "${key}":`, error);
    return null;
  }
};

export class Auth {
  // Token management
  getAccessToken = () => {
    return getFromStorage('accessToken');
  };

  getRefreshToken = () => {
    return getFromStorage('refreshToken');
  };

  setTokens = (accessToken, refreshToken = null) => {
    if (accessToken) {
      setToStorage('accessToken', accessToken);
    }
    if (refreshToken) {
      setToStorage('refreshToken', refreshToken);
    }
  };

  // User management
  getUser = () => {
    return parseJSONFromStorage('user');
  };

  setUser = (user) => {
    if (user) {
      setToStorage('user', JSON.stringify(user));
    }
  };

  // Authentication status
  isAuthenticated = () => {
    const token = this.getAccessToken();
    
    if (!token) {
      return false;
    }

    try {
      const decoded = jwtDecode(token);
      const currentTime = Date.now() / 1000;

      // Check if token is expired
      if (decoded.exp && decoded.exp < currentTime) {
        // Token is expired, clear it
        this.clearAuthData();
        return false;
      }

      // Additional validation: check if user exists
      const user = this.getUser();
      if (!user) {
        this.clearAuthData();
        return false;
      }

      return true;
    } catch (error) {
      console.warn('Error decoding token:', error);
      this.clearAuthData();
      return false;
    }
  };

  // Token expiration check
  isTokenExpired = (token = null) => {
    const tokenToCheck = token || this.getAccessToken();
    
    if (!tokenToCheck) {
      return true;
    }

    try {
      const decoded = jwtDecode(tokenToCheck);
      const currentTime = Date.now() / 1000;
      return decoded.exp ? decoded.exp < currentTime : false;
    } catch (error) {
      console.warn('Error checking token expiration:', error);
      return true;
    }
  };

  // Get token expiration time
  getTokenExpiration = (token = null) => {
    const tokenToCheck = token || this.getAccessToken();
    
    if (!tokenToCheck) {
      return null;
    }

    try {
      const decoded = jwtDecode(tokenToCheck);
      return decoded.exp ? new Date(decoded.exp * 1000) : null;
    } catch (error) {
      console.warn('Error getting token expiration:', error);
      return null;
    }
  };

  // Permission management
  isGrantToAccess = (resource = null) => {
    const user = this.getUser();

    if (!user) {
      return false;
    }

    // If no specific resource is requested, just check if user exists and is authenticated
    if (!resource) {
      return this.isAuthenticated();
    }

    // Check permissions array
    if (Array.isArray(user.permissions)) {
      return user.permissions.some(permission => 
        permission && 
        (permission.name === resource || permission.resource === resource)
      );
    }

    // Check roles array (fallback)
    if (Array.isArray(user.roles)) {
      return user.roles.some(role => 
        role && 
        (role.name === resource || role === resource)
      );
    }

    // Check single role (fallback)
    if (user.role) {
      return user.role === resource || user.role.name === resource;
    }

    return false;
  };

  // Check specific permission with action
  hasPermission = (resource, action = 'read') => {
    const user = this.getUser();

    if (!user || !Array.isArray(user.permissions)) {
      return false;
    }

    return user.permissions.some(permission => {
      if (!permission) return false;
      
      const resourceMatch = permission.name === resource || permission.resource === resource;
      const actionMatch = !permission.actions || 
                         (Array.isArray(permission.actions) && permission.actions.includes(action)) ||
                         permission.action === action;
      
      return resourceMatch && actionMatch;
    });
  };

  // Role checking
  hasRole = (roleName) => {
    const user = this.getUser();

    if (!user) {
      return false;
    }

    // Check roles array
    if (Array.isArray(user.roles)) {
      return user.roles.some(role => 
        role && (role.name === roleName || role === roleName)
      );
    }

    // Check single role
    if (user.role) {
      return user.role === roleName || user.role.name === roleName;
    }

    return false;
  };

  // Get user information
  getUserInfo = () => {
    const user = this.getUser();
    const token = this.getAccessToken();

    if (!user || !token) {
      return null;
    }

    try {
      const decoded = jwtDecode(token);
      return {
        ...user,
        tokenInfo: {
          exp: decoded.exp,
          iat: decoded.iat,
          expiresAt: decoded.exp ? new Date(decoded.exp * 1000) : null,
          issuedAt: decoded.iat ? new Date(decoded.iat * 1000) : null,
        }
      };
    } catch (error) {
      console.warn('Error getting user info:', error);
      return user;
    }
  };

  // Authentication data management
  setAuthData = ({ accessToken, refreshToken, user }) => {
    if (accessToken) {
      setToStorage('accessToken', accessToken);
    }
    if (refreshToken) {
      setToStorage('refreshToken', refreshToken);
    }
    if (user) {
      setToStorage('user', JSON.stringify(user));
    }
  };

  clearAuthData = () => {
    removeFromStorage('accessToken');
    removeFromStorage('refreshToken');
    removeFromStorage('user');
    removeFromStorage('refreshTokenUrl');
    removeFromStorage('sidemenu_submenu');
    removeFromStorage('sidemenu_key');
  };

  // Logout
  logout = () => {
    this.clearAuthData();
    
    // Optional: Redirect to login page
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
  };

  // Check if token needs refresh (expires within next 5 minutes)
  needsRefresh = (bufferTime = 5 * 60) => { // 5 minutes buffer
    const token = this.getAccessToken();
    
    if (!token) {
      return false;
    }

    try {
      const decoded = jwtDecode(token);
      const currentTime = Date.now() / 1000;
      const expirationTime = decoded.exp;

      return expirationTime && (expirationTime - currentTime) < bufferTime;
    } catch (error) {
      console.warn('Error checking if token needs refresh:', error);
      return false;
    }
  };

  // Debug helper
  getDebugInfo = () => {
    const user = this.getUser();
    const token = this.getAccessToken();
    
    return {
      isAuthenticated: this.isAuthenticated(),
      hasToken: !!token,
      hasUser: !!user,
      tokenExpired: this.isTokenExpired(),
      tokenExpiration: this.getTokenExpiration(),
      needsRefresh: this.needsRefresh(),
      user: user ? {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        permissions: user.permissions?.length || 0,
      } : null,
    };
  };
}


export default new Auth();