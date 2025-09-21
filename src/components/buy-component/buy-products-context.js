import React from 'react'

const BuyContext = React.createContext()

const BuyProvider = BuyContext.Provider
const BuyConsumer = BuyContext.Consumer

export { BuyProvider, BuyConsumer }

export default BuyContext
