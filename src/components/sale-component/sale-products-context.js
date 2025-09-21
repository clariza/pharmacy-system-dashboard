import { createContext } from 'react';

const SaleContext = createContext();

const SaleProvider = SaleContext.Provider;
// Consumer is rarely used with hooks, but we'll keep it for backward compatibility
const SaleConsumer = SaleContext.Consumer;

export { SaleProvider, SaleConsumer };
export default SaleContext;