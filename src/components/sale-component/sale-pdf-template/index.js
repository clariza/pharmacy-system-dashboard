import pdfMake from 'pdfmake/build/pdfmake';
import * as pdfFonts from 'pdfmake/build/vfs_fonts';
// import logo from '../../assets/images/logo';
import moment from 'moment';

pdfMake.vfs = pdfFonts.vfs;

class SalePdfTemplate {
  constructor(user, saleData) {
    this.user = user;
    this.saleData = saleData;
    this.docDefinition = this.getTemplate();
  }

  getBodyToPrint() {
    const { selectedProducts } = this.saleData;
    const result = [];

    // Encabezados de la tabla
    result.push([ 
      { text: 'CODIGO', style: 'rowHeader' },
      { text: 'PRODUCTO', style: 'rowHeader' },
      { text: 'LINEA', style: 'rowHeader' },
      { text: 'CANTIDAD', style: 'rowHeader' },
      { text: 'P/UNITARIO', style: 'rowHeader' },
      { text: 'TOTAL', style: 'rowHeader' }
    ]);

    // Datos de productos
    if (selectedProducts && Array.isArray(selectedProducts)) {
      selectedProducts.forEach(item => {
        if (item.quantity && item.quantity > 0) {
          result.push([
            { text: item.barcode || '', style: 'tableBody' }, 
            { text: item.name || '', style: 'tableBody' }, 
            { text: item.mark?.name || '', style: 'tableBody' }, 
            { text: item.quantity.toString(), style: 'tableBody' }, 
            { text: item.salePrice?.toString() || '', style: 'tableBody' }, 
            { text: item.total?.toString() || '', style: 'tableBody' }, 
          ]);
        }
      });
    }

    return result;
  }

  getTemplate() {
    const bodyToPrint = this.getBodyToPrint();
    const saleTableConf = {};

    if (bodyToPrint.length > 0) {
      saleTableConf.table = {
        headerRows: 1,
        widths: [ 'auto', 'auto', 'auto', 'auto', 'auto', '*' ],
        body: bodyToPrint
      };

      saleTableConf.margin = [0, 10, 0, 10];
    }

    return {
      info: {
        title: `VENTA-${moment().format('LLLL')}`,
        author: this.user?.name || ''
      },
      content: [
        {
          columns: [
            { width: '*', text: '' },
            {
              width: 180,
              text: moment().format('LLLL'),
              style: 'clientValue'
            }
          ],
          columnGap: 10
        }, 
        {
          text: 'VENTA',
          style: 'title'
        }, 
        {
          stack: [
            { 
              columns: [
                { text: 'CLIENTE:', style: 'clientTitle' }, 
                { text: this.saleData.client?.name || '', style: 'clientValue' }, 
                { text: 'NIT:', style: 'clientTitle' }, 
                { text: this.saleData.client?.documentIdentifier || '', style: 'clientValue' }, 
              ] 
            },
          ],
          margin: [0, 5, 0, 10]
        }, 
        {
          stack: [
            { 
              columns: [
                { text: 'USUARIO:', style: 'clientValue' }, 
                { text: this.user?.name || '', style: 'clientValue' }, 
                { text: 'SUCURSAL:', style: 'clientValue' }, 
                { text: this.user?.warehouse?.name || '', style: 'clientValue' }, 
              ] 
            },
          ],
          margin: [0, 5, 0, 10]
        },
        saleTableConf, 
        {
          stack: [
            { 
              columns: [
                { text: 'SUBTOTAL:', style: 'summaryPriceTitle' }, 
                { text: this.saleData.totalPrice?.toString() || '0', style: 'summaryPriceTitle' }
              ]
            },
          ],
          columnGap: 3
        }, 
        {
          stack: [
            { 
              columns: [
                { text: 'DESCUENTO:', style: 'summaryPriceTitle' }, 
                { text: this.saleData.discountCash?.toString() || '0', style: 'summaryPriceTitle' }
              ]
            },
          ]
        }, 
        {
          stack: [
            { 
              columns: [
                { text: 'TOTAL:', style: 'summaryPriceValue' }, 
                { text: this.saleData.finalPrice?.toString() || '0', style: 'summaryPriceValue' }
              ]
            },
          ]
        }
      ],
      styles: {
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
        summaryPriceTitle: {
          fontSize: 9,
          bold: false,
          alignment: 'right'
        },
        summaryPriceValue: {
          fontSize: 10,
          bold: true,
          alignment: 'right'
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
      },
      defaultStyle: {
        font: 'Roboto'
      }
    };
  }

  // Método para generar el PDF
  async generatePdf(action = 'open') {
    try {
      const pdfDocGenerator = pdfMake.createPdf(this.docDefinition);
      
      switch (action) {
        case 'open':
          pdfDocGenerator.open();
          break;
        case 'download':
          pdfDocGenerator.download(`venta-${moment().format('YYYY-MM-DD-HH-mm-ss')}.pdf`);
          break;
        case 'print':
          pdfDocGenerator.print();
          break;
        default:
          pdfDocGenerator.open();
      }
      
      return true;
    } catch (error) {
      console.error('Error al generar el PDF:', error);
      throw error;
    }
  }

  // Método para obtener el PDF como base64
  async getBase64() {
    try {
      return new Promise((resolve, reject) => {
        pdfMake.createPdf(this.docDefinition).getBase64((data) => {
          resolve(data);
        });
      });
    } catch (error) {
      console.error('Error al obtener PDF en base64:', error);
      throw error;
    }
  }
}

export default SalePdfTemplate;