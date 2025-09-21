import { configureStore } from '@reduxjs/toolkit';
import loggerMiddleware from './middleware/logger';
import rootReducer from './reducers';

// Monitor reducers enhancer (if still needed)
import monitorReducersEnhancer from './enhancers/monitorReducers';

export default function createAppStore(preloadedState) {
  const store = configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefaultMiddleware) => 
      getDefaultMiddleware({
        // Redux Toolkit incluye thunk por defecto
        thunk: true,
        serializableCheck: {
          // Ignorar estas rutas en el state para el check de serialización
          ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
          ignoredPaths: ['register', 'rehydrate'],
        },
        immutableCheck: {
          // Configurar el check de inmutabilidad
          warnAfter: 32,
        },
      })
      .concat(loggerMiddleware), // Solo añadir middleware personalizado
    
    // DevTools automáticamente habilitado en desarrollo
    devTools: process.env.NODE_ENV !== 'production' && {
      // Configuración personalizada para DevTools
      name: 'Pharmacy Management System',
      trace: true,
      traceLimit: 25,
    },
    
    // Enhancers adicionales si los necesitas
    enhancers: (getDefaultEnhancers) => 
      process.env.NODE_ENV !== 'production' 
        ? getDefaultEnhancers().concat(monitorReducersEnhancer)
        : getDefaultEnhancers(),
  });

  // Hot reloading para reducers en desarrollo
  if (process.env.NODE_ENV !== 'production' && module.hot) {
    module.hot.accept('./reducers', () => {
      const newRootReducer = require('./reducers').default;
      store.replaceReducer(newRootReducer);
    });
  }

  return store;
}