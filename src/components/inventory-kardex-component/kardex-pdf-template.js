// Configuración segura de pdfMake sin imports problemáticos en el nivel superior
import moment from 'moment';
let pdfMake = null;
let pdfMakeInitialized = false;
// Función para obtener pdfMake de forma segura
const getPdfMake = () => {
  if (pdfMakeInitialized) return pdfMake;

  try {
    const pdfMakeModule = require('pdfmake/build/pdfmake');
    pdfMake = pdfMakeModule.default || pdfMakeModule;

    if (pdfMake) {
      try {
        const pdfFonts = require('pdfmake/build/vfs_fonts');
        if (pdfFonts?.pdfMake?.vfs) {
          pdfMake.vfs = pdfFonts.pdfMake.vfs;
        } else if (pdfFonts?.vfs) {
          pdfMake.vfs = pdfFonts.vfs;
        } else {
          pdfMake.fonts = {
            Roboto: {
              normal: 'Helvetica',
              bold: 'Helvetica-Bold',
              italics: 'Helvetica-Oblique',
              bolditalics: 'Helvetica-BoldOblique'
            }
          };
        }
      } catch (fontError) {
        console.warn('Error loading fonts:', fontError);
        pdfMake.fonts = {
          Roboto: {
            normal: 'Helvetica',
            bold: 'Helvetica-Bold',
            italics: 'Helvetica-Oblique',
            bolditalics: 'Helvetica-BoldOblique'
          }
        };
      }
    }
    pdfMakeInitialized = true;
  } catch (error) {
    console.error('Error loading pdfMake:', error);
    pdfMake = null;
    pdfMakeInitialized = true;
  }

  return pdfMake;
};


// Configuración de estilos reutilizable
const PDF_STYLES = {
  branchHeader: {
    fontSize: 8
  },
  title: {
    fontSize: 14,
    bold: true,
    alignment: 'center'
  },
  clientTitle: {
    fontSize: 10,
    bold: true
  },
  clientValue: {
    fontSize: 9,
    bold: false,
    alignment: 'left'
  },
  rowHeader: {
    bold: true, 
    fillColor: '#AAAAAA', 
    fontSize: 10, 
    alignment: 'center'
  },
  policy: {
    fontSize: 7
  },
  sign: {
    fontSize: 9,
    alignment: 'center'
  },
  tableBody: {
    fontSize: 9,
    alignment: 'left'
  },
  tableItem: {
    bold: true,
    fontSize: 10,
    alignment: 'left'
  },
  tableBodySectionName: {
    fontSize: 10,
    alignment: 'center',
    bold: true,
    decoration: 'underline'
  }
};

// Headers de la tabla como constante
const TABLE_HEADERS = [
  { text: 'CODIGO BARRA', style: 'rowHeader' }, 
  { text: 'PRODUCTO', style: 'rowHeader' }, 
  { text: 'ALMACEN', style: 'rowHeader' }, 
  { text: 'FECHA REGISTRO', style: 'rowHeader' }, 
  { text: 'ENTRADA', style: 'rowHeader' }, 
  { text: 'SALIDA', style: 'rowHeader' }
];

// Ancho de columnas optimizado
const COLUMN_WIDTHS = ['auto', 'auto', 'auto', 'auto', 'auto', '*'];

/**
 * Utilidad para formatear fechas de manera consistente
 */
const formatDate = (date) => {
  if (!date) return '';
  return moment(date).format('DD MMMM [de] YYYY');
};

/**
 * Utilidad para formatear fecha corta
 */
const formatShortDate = (date) => {
  if (!date) return '';
  return moment(date).format('DD/MM/YYYY');
};

/**
 * Valida que el kardex sea un array válido
 */
const isValidKardexData = (kardex) => {
  return kardex && Array.isArray(kardex) && kardex.length > 0;
};

/**
 * Genera el cuerpo de la tabla para el PDF
 */
const generateTableBody = (kardex) => {
  const result = [TABLE_HEADERS];

  if (!isValidKardexData(kardex)) {
    // Retorna solo headers si no hay datos
    return result;
  }

  // Procesa cada item del kardex
  kardex.forEach(item => {
    if (!item) return; // Skip null/undefined items
    
    result.push([
      { text: item.barcode || '-', style: 'tableBody' }, 
      { text: item.product || '-', style: 'tableBody' }, 
      { text: item.warehouse || '-', style: 'tableBody' }, 
      { text: formatDate(item.datetime), style: 'tableBody' }, 
      { text: item.input || '0', style: 'tableBody' }, 
      { text: item.output || '0', style: 'tableBody' }
    ]);
  });

  return result;
};

/**
 * Genera la configuración de la tabla
 */
const generateTableConfig = (bodyToPrint) => {
  if (!bodyToPrint || bodyToPrint.length <= 1) {
    // Solo headers o vacío
    return {};
  }

  return {
    table: {
      headerRows: 1,
      widths: COLUMN_WIDTHS,
      body: bodyToPrint
    },
    margin: [0, 10, 0, 10]
  };
};

/**
 * Genera la información del documento PDF
 */
const generateDocInfo = (userName) => ({
  title: `Kardex-${moment().format('LLLL')}`,
  author: userName || 'Sistema'
});

/**
 * Genera la sección de fechas del reporte
 */
const generateDateSection = (startDate, endDate) => ({
  stack: [
    { 
      columns: [
        { text: 'FECHA INICIO:', style: 'clientTitle' }, 
        { text: formatDate(startDate), style: 'clientValue' }, 
        { text: 'FECHA FIN:', style: 'clientTitle' }, 
        { text: formatDate(endDate), style: 'clientValue' }
      ] 
    }
  ],
  margin: [0, 5, 0, 10]
});

/**
 * Genera la sección de encabezado del PDF
 */
const generateHeaderSection = () => ({
  columns: [
    // Logo comentado - descomentar cuando esté disponible
    // {
    //   image: logo,
    //   width: 90,
    //   height: 60
    // }, 
    // Información de la empresa comentada
    // {
    //   width: '*',
    //   stack: [
    //     {columns: [{width: 'auto', text: 'Oficina Central:', bold: true}, {width: '*', text: 'Av. Ayacucho Nº 1634 Telf: 4554541 - 4522237'}], columnGap: 3},
    //     // ... más información de sucursales
    //   ],
    //   style: 'branchHeader'
    // }, 
    { width: '*', text: '' },
    {
      width: 80,
      text: formatShortDate(new Date())
    }
  ],
  columnGap: 10
});

/**
 * Clase modernizada para generar plantillas PDF de Kardex
 */
class KardexPdfTemplate {
  constructor(startDate, endDate, kardex, userName) {
    // Validación de parámetros
    if (!startDate || !endDate) {
      throw new Error('Las fechas de inicio y fin son requeridas');
    }

    this.startDate = startDate;
    this.endDate = endDate;
    this.kardex = kardex;
    this.userName = userName;
    
    // Genera la definición del documento
    this.docDefinition = this.generateTemplate();
  }

  /**
   * Método legacy para compatibilidad
   * @deprecated Use generateTableBody instead
   */
  getBodyToPrint(kardex) {
    console.warn('getBodyToPrint is deprecated. Use generateTableBody instead.');
    return generateTableBody(kardex);
  }

  /**
   * Genera la plantilla completa del PDF
   */
  generateTemplate() {
    const bodyToPrint = generateTableBody(this.kardex);
    const tableConfig = generateTableConfig(bodyToPrint);

    return {
      info: generateDocInfo(this.userName),
      content: [
        generateHeaderSection(),
        {
          text: 'KARDEX',
          style: 'title'
        },
        generateDateSection(this.startDate, this.endDate),
        tableConfig
      ],
      styles: PDF_STYLES
    };
  }

  /**
   * Método legacy para compatibilidad
   * @deprecated Use generateTemplate instead
   */
  getTemplate(startDate, endDate, kardex, userName) {
    console.warn('getTemplate is deprecated. Use generateTemplate instead.');
    this.startDate = startDate;
    this.endDate = endDate;
    this.kardex = kardex;
    this.userName = userName;
    return this.generateTemplate();
  }

  /**
   * Método estático para crear una instancia y generar PDF directamente
   */
  static createAndOpen(startDate, endDate, kardex, userName) {
    try {
      const pdfMakeInstance = getPdfMake();
      
      if (!pdfMakeInstance) {
        throw new Error('pdfMake no está disponible');
      }

      const template = new KardexPdfTemplate(startDate, endDate, kardex, userName);
      
      if (!template.docDefinition) {
        throw new Error('No se pudo generar la definición del documento PDF');
      }

      pdfMakeInstance.createPdf(template.docDefinition).open();
      return true;
    } catch (error) {
      console.error('Error generando PDF:', error);
      alert(`Error generando PDF: ${error.message}. Por favor, recarga la página e intenta nuevamente.`);
      return false;
    }
  }

  /**
   * Método para descargar el PDF
   */
  download(filename) {
    try {
      const pdfMakeInstance = getPdfMake();
      
      if (!pdfMakeInstance) {
        throw new Error('pdfMake no está disponible');
      }

      const defaultFilename = `kardex-${moment().format('YYYY-MM-DD')}.pdf`;
      pdfMakeInstance.createPdf(this.docDefinition).download(filename || defaultFilename);
    } catch (error) {
      console.error('Error descargando PDF:', error);
      alert(`Error descargando PDF: ${error.message}`);
    }
  }

  /**
   * Método para obtener el PDF como blob
   */
  async getBlob() {
    return new Promise((resolve, reject) => {
      try {
        const pdfMakeInstance = getPdfMake();
        
        if (!pdfMakeInstance) {
          reject(new Error('pdfMake no está disponible'));
          return;
        }

        pdfMakeInstance.createPdf(this.docDefinition).getBlob((blob) => {
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error('Error generando blob del PDF'));
          }
        });
      } catch (error) {
        reject(error);
      }
    });
  }
}

export default KardexPdfTemplate;

// Exportar también las utilidades para uso independiente
export {
  generateTableBody,
  generateTableConfig,
  formatDate,
  formatShortDate,
  isValidKardexData,
  PDF_STYLES,
  TABLE_HEADERS,
  COLUMN_WIDTHS
};