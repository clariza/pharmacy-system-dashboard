import pdfMake from "pdfmake/build/pdfmake";
import * as pdfFonts from "pdfmake/build/vfs_fonts";
import moment from 'moment';

// Asignación segura de fuentes para pdfmake (compatible con versiones recientes)
pdfMake.vfs = pdfFonts.pdfMake?.vfs || pdfFonts;

class CloseCashierPdfTemplate {
  constructor(closeCashier, userName) {
    this.docDefinition = this.getTemplate(closeCashier, userName);
  }

  getTemplate(closeCashier, userName) {
    return {
      info: {
        title: `Cierre Caja-${moment().format('LLLL')}`,
        author: userName
      },
      content: [
        {
          columns: [
            {width: '*', text: ''},
            {
              width: 180,
              text: `Impreso: ${moment().format('DD/MM/YYYY')}`
            }
          ],
          columnGap: 10
        }, {
          text:'CIERRE DE CAJA',
          style: 'title'
        }, {
          table: {
            headerRows: 1,
            widths: [ 'auto', '*' ],
            body: [
              [{text: 'REGISTRO', style: 'rowHeader'}, {text: ' ', style: 'rowHeader'}], 
              [{text: 'USUARIO', style: 'tableBody'}, {text: closeCashier.user.name, style: 'tableBody'}], 
              [{text: 'ALMACEN', style: 'tableBody'}, {text: closeCashier.warehouse.name, style: 'tableBody'}], 
              [{text: 'FECHA INICIO', style: 'tableBody'}, {text: moment(closeCashier.start_date).format('llll'), style: 'tableBody'}], 
              [{text: 'FECHA FIN', style: 'tableBody'}, {text: moment(closeCashier.end_date).format('llll'), style: 'tableBody'}], 
              [{text: 'MONTO', style: 'tableBody'}, {text: `${closeCashier.amount} Bs.`, style: 'tableBody'}]
            ]
          },
          margin: [0, 20, 0, 10]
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
        rowHeader: {
          bold: true, 
          fillColor: '#AAAAAA', 
          fontSize: 10, 
          alignment: 'center'
        },
        tableBody: {
          fontSize: 9,
          alignment: 'left'
        }
      }
    };
  }
}

export default CloseCashierPdfTemplate;