import { createContext } from 'react';

const InventoryInputContext = createContext();

const InventoryInputProvider = InventoryInputContext.Provider;
const InventoryInputConsumer = InventoryInputContext.Consumer;

export { InventoryInputProvider, InventoryInputConsumer };
export default InventoryInputContext;