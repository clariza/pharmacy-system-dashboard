import { NumeroALetras } from './number-to-letter'

const toPascalCase = (str) => {
  return str.replace(/(\w)(\w*)/g,
  function(g0,g1,g2){return g1.toUpperCase() + g2.toLowerCase()})
}

const thousands_separators = num => {
  if (!isNaN(num)) {
    var num_parts = num.toString().split(".")
    num_parts[0] = num_parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",")
    return num_parts.join(".")
  }

  return 0
}

const numberToLetters = (number) => NumeroALetras(number, 
  {plural: 'BOLIVIANOS', singular: 'BOLIVIANO', centPlural: 'CENTAVOS', centSingular: 'CENTAVO'})

const displayResponseMessage = (response, messageTooltip) => {
  const { status, message } = response
  const TIME_DISPLAY_SUCCESS_MESSAGES = 1
  const TIME_DISPLAY_FAIL_MESSAGES = 5

  switch(status) {
    case 200:
      messageTooltip.success(message, TIME_DISPLAY_SUCCESS_MESSAGES)
    break
    case 201:
      messageTooltip.success(message, TIME_DISPLAY_SUCCESS_MESSAGES)
    break
    case 204:
      messageTooltip.warning(message, TIME_DISPLAY_SUCCESS_MESSAGES)
    break
    case 401:
      messageTooltip.warning(message, TIME_DISPLAY_FAIL_MESSAGES)
    break
    default:
      messageTooltip.error(message, TIME_DISPLAY_FAIL_MESSAGES)
    break
  }
}

const displayNotificationMessage = (response, notification) => {
  const DURATION = 3
  if (response && response.status && response.message) {
    const { status, message } = response

    switch(status) {
      case 200:
        notification.success({ message: 'Exito', description: message, DURATION})
        break
      case 201:
        notification.success({ message: 'Exito al crear', description: message, DURATION })
        break
      case 204:
        notification.warning({ message: 'Advertencia', description: message, DURATION })
        break
      case 401:
        notification.error({ message: 'Error autenticacion', description: message, DURATION })
        break
      case 500:
        notification.error({ message: 'Error en el servidor', description: message, DURATION })
        break
      default:
        break
    }
  }
}

const generateEmptyProducts = (numItems, keyName) => {
  const result = []

  for (let index = 0; index < numItems; index++) {
    const random = Math.floor(Math.random() * 1000)
    const uniqueKey = (new Date()).getTime() + random + index
    result.push({ [keyName] : uniqueKey })
  }

  return result
}

function getExpireColor (momentObj, text) {
  const now = momentObj()
  const expireDate = momentObj(new Date(text))
  const diffMonths = now.diff(expireDate, 'months')

  if (0 <= diffMonths) {
    return 'red'
  }

  if (-3 <= diffMonths) {
    return 'orange'
  }

  if (-6 <= diffMonths) {
    return 'green'
  }

  return ''
}

export { 
  toPascalCase, 
  numberToLetters, 
  thousands_separators, 
  displayResponseMessage, 
  generateEmptyProducts,
  displayNotificationMessage,
  getExpireColor
}
