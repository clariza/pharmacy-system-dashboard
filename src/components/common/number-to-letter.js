// Código actualizado para React 19.1 y mejores prácticas de JavaScript
// Basado en: https://gist.github.com/alfchee/e563340276f89b22042a :cite[2]

const Unidades = (num) => {
  switch (num) {
    case 1: return 'UN';
    case 2: return 'DOS';
    case 3: return 'TRES';
    case 4: return 'CUATRO';
    case 5: return 'CINCO';
    case 6: return 'SEIS';
    case 7: return 'SIETE';
    case 8: return 'OCHO';
    case 9: return 'NUEVE';
    default: return '';
  }
};

const Decenas = (num) => {
  const decena = Math.floor(num / 10);
  const unidad = num - (decena * 10);

  switch (decena) {
    case 1:
      switch (unidad) {
        case 0: return 'DIEZ';
        case 1: return 'ONCE';
        case 2: return 'DOCE';
        case 3: return 'TRECE';
        case 4: return 'CATORCE';
        case 5: return 'QUINCE';
        default: return `DIECI${Unidades(unidad)}`;
      }
    case 2:
      switch (unidad) {
        case 0: return 'VEINTE';
        default: return `VEINTI${Unidades(unidad)}`;
      }
    case 3: return DecenasY('TREINTA', unidad);
    case 4: return DecenasY('CUARENTA', unidad);
    case 5: return DecenasY('CINCUENTA', unidad);
    case 6: return DecenasY('SESENTA', unidad);
    case 7: return DecenasY('SETENTA', unidad);
    case 8: return DecenasY('OCHENTA', unidad);
    case 9: return DecenasY('NOVENTA', unidad);
    case 0: return Unidades(unidad);
    default: return '';
  }
};

const DecenasY = (strSin, numUnidades) => {
  if (numUnidades > 0) return `${strSin} Y ${Unidades(numUnidades)}`;
  return strSin;
};

const Centenas = (num) => {
  const centenas = Math.floor(num / 100);
  const decenas = num - (centenas * 100);

  switch (centenas) {
    case 1:
      if (decenas > 0) return `CIENTO ${Decenas(decenas)}`;
      return 'CIEN';
    case 2: return `DOSCIENTOS ${Decenas(decenas)}`;
    case 3: return `TRESCIENTOS ${Decenas(decenas)}`;
    case 4: return `CUATROCIENTOS ${Decenas(decenas)}`;
    case 5: return `QUINIENTOS ${Decenas(decenas)}`;
    case 6: return `SEISCIENTOS ${Decenas(decenas)}`;
    case 7: return `SETECIENTOS ${Decenas(decenas)}`;
    case 8: return `OCHOCIENTOS ${Decenas(decenas)}`;
    case 9: return `NOVECIENTOS ${Decenas(decenas)}`;
    default: return Decenas(decenas);
  }
};

const Seccion = (num, divisor, strSingular, strPlural) => {
  const cientos = Math.floor(num / divisor);
  const resto = num - (cientos * divisor);
  let letras = '';

  if (cientos > 0) {
    letras = (cientos > 1) ? `${Centenas(cientos)} ${strPlural}` : strSingular;
  }

  if (resto > 0) {
    letras += '';
  }

  return letras;
};

const Miles = (num) => {
  const divisor = 1000;
  const cientos = Math.floor(num / divisor);
  const resto = num - (cientos * divisor);
  const strMiles = Seccion(num, divisor, 'UN MIL', 'MIL');
  const strCentenas = Centenas(resto);

  if (strMiles === '') return strCentenas;
  return `${strMiles} ${strCentenas}`;
};

const Millones = (num) => {
  const divisor = 1000000;
  const cientos = Math.floor(num / divisor);
  const resto = num - (cientos * divisor);
  const strMillones = Seccion(num, divisor, 'UN MILLÓN DE', 'MILLONES DE');
  const strMiles = Miles(resto);

  if (strMillones === '') return strMiles;
  return `${strMillones} ${strMiles}`;
};

const NumeroALetras = (num, currency = {}) => {
  const {
    plural = 'PESOS CHILENOS',
    singular = 'PESO CHILENO',
    centPlural = 'CHIQUI PESOS CHILENOS',
    centSingular = 'CHIQUI PESO CHILENO'
  } = currency;

  const enteros = Math.floor(num);
  const centavos = Math.round((num - enteros) * 100);

  let letrasCentavos = '';
  if (centavos > 0) {
    const centavosTexto = (centavos === 1) ?
      `${Millones(centavos)} ${centSingular}` :
      `${Millones(centavos)} ${centPlural}`;
    letrasCentavos = `CON ${centavosTexto}`;
  }

  if (enteros === 0) return `CERO ${plural} ${letrasCentavos}`;
  if (enteros === 1) return `${Millones(enteros)} ${singular} ${letrasCentavos}`;
  return `${Millones(enteros)} ${plural} ${letrasCentavos}`;
};

export { NumeroALetras };