import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import logo from '../../assets/images/logo';
import moment from 'moment';
import { toPascalCase, numberToLetters } from '../common/r-util';

// Solución: Asignar correctamente las fuentes según la nueva API de pdfmake
if (pdfFonts && pdfFonts.pdfMake) {
  pdfMake.vfs = pdfFonts.pdfMake.vfs;
} else {
  pdfMake.vfs = pdfFonts;
}

// Configurar las fuentes
pdfMake.fonts = {
  Roboto: {
    normal: 'Roboto-Regular.ttf',
    bold: 'Roboto-Medium.ttf',
    italics: 'Roboto-Italic.ttf',
    bolditalics: 'Roboto-MediumItalic.ttf'
  }
};

class PaymentPdfTemplate {
  constructor(userName, client, order, pays, isSingle) {
    this.docDefinition = this.getTemplate(userName, client, order, pays, isSingle);
  }

  // Resto del código sin cambios...
  getBodyToPrint(pays) {
    const result = [];
    result.push([ 
      {text: 'CÓDIGO', style: 'rowHeader'}, 
      {text: 'RESPONSABLE', style: 'rowHeader'}, 
      {text: 'FECHA', style: 'rowHeader'}, 
      {text: 'MONTO', style: 'rowHeader'}, 
      {text: 'TIPO', style: 'rowHeader'},
      {text: 'OBSERVACIÓN', style: 'rowHeader'} 
    ]);

    if (pays && Array.isArray(pays)) {
      pays.forEach(pay => {
        result.push([
          {text: pay.id, style: 'tableBody'}, 
          {text: pay.user ? toPascalCase("".concat(pay.user.firstName, ' ', pay.user.lastName)) : pay.userFullName, style: 'tableBody'}, 
          {text: "".concat(moment(pay.date).format('ll'),', ', pay.time), style: 'tableBody'}, 
          {text: pay.amount, style: 'tableBody'}, 
          {text: pay.type, style: 'tableBody'}, 
          {text: pay.observation, style: 'tableBody'}
        ]);
      });
    }

    return result;
  }

  getTemplate(userName, client, order, pays, isSingle) {
    const bodyToPrint = this.getBodyToPrint(pays);
    let totalPays = 0;
    let debt = 0;
    if (pays && Array.isArray(pays)) {
      pays.forEach(pay => totalPays += pay.amount);
    }

    const paymentTableConf = {};
    const debtOrderConf = {};

    if (bodyToPrint.length > 0) {
      if (order && order.lastPrice) {
        debt = order.lastPrice - totalPays;
      }

      paymentTableConf['table'] = {
        headerRows: 1,
        widths: [ 'auto', 'auto', 'auto', 'auto', 'auto', '*' ],
        body: bodyToPrint
      };

      paymentTableConf['margin'] = [0, 10, 0, 10];
    }

    if (pays && pays.length > 0) {
      debtOrderConf['table'] = {
        headerRows: 1,
        widths: [ 'auto', '*' ],
        body: [
          [
            {text: 'SALDO ACTUAL:', fillColor: '#AAAAAA', alignment: 'right', fontSize: 10}, 
            {
              text: "".concat(debt, ' BOLIVIANOS'), 
              fillColor: '#AAAAAA',
              alignment: 'center',
              fontSize: 8
            },
          ]
        ]
      };

      debtOrderConf['margin'] = [0, 10, 0, 10];
    }

    return {
      info: {
        title: "".concat('Pago-', moment().format('LLLL')),
        author: userName
      },
      content: [
        {
          columns: [
            {
              image: logo,
              width: 90,
              height: 60
            }, {
              width: '*',
              stack: [
                {columns: [{width: 'auto', text: 'Oficina Central:', bold: true}, {width: '*', text: 'Av. Ayacucho Nº 1634 Telf: 4554541 - 4522237'}], columnGap: 3},
                {columns: [{width: 'auto', text: 'Fabrica:', bold: true}, {width: '*', text: 'Av. Belgica (Valle Hermoso) Telf/Fax: 4237257 - 4761748'}], columnGap: 3},
                {columns: [{width: 'auto', text: 'Sucursal Punata:', bold: true}, {width: '*', text: 'Av. Mayor Rocha s/n Telf: 4577205'}], columnGap: 3},
                {columns: [{width: 'auto', text: 'Sucursal Sacaba:', bold: true}, {width: '*', text: 'Calle Sucre Telf: 4701604'}], columnGap: 3},
                {columns: [{width: 'auto', text: 'Pag. Web:', bold: true}, {width: '*', text: 'www.mafume.com'}], columnGap: 3},
                {columns: [{width: 'auto', text: 'e-mail:', bold: true}, {width: '*', text: 'info@mafume.com'}], columnGap: 3},
                'Cochabamba - Bolivia'
              ],
              style: 'branchHeader'
            }, {
              width: 80,
              text: "PEDIDO Nº ".concat(order.id)
            }
          ],
          columnGap: 10
        }, {
          text: isSingle ? 'COMPROBANTE DE PAGO' : 'COMPROBANTE DE PAGOS',
          style: 'title'
        }, {
          stack: [
            { columns: [{text: 'FECHA:', style: 'clientTitle'}, {text: moment().format('DD MMMM [de] YYYY'), style: 'clientValue'}, {}, {}] },
            { columns: [{text: 'CLIENTE:', style: 'clientTitle'}, {text: client.fullname || '', style: 'clientValue'}, {}, {}] },
            { columns: [{text: 'TRABAJOS:', style: 'clientTitle'}, {}, {}, {}] },
            { columns: [{text: order.works || '', style: 'clientValue', width: 'auto'},] },
          ],
          margin: [0, 5, 0, 10]
        }, 
        paymentTableConf, 
        {
          table: {
            headerRows: 1,
            widths: [ 'auto', 'auto', '*', 'auto', 'auto' ],
            body: [
              [
                {text: 'COSTO PEDIDO', colSpan: 4,alignment: 'right', fillColor: '#AAAAAA', fontSize: 10},
                {},
                {},
                {},
                {text: order.lastPrice, fillColor: '#AAAAAA', alignment: 'center', fontSize: 10}
              ],
              [
                {text: 'TOTAL PAGOS', colSpan: 4, alignment: 'right', fillColor: '#AAAAAA', fontSize: 10},
                {},
                {},
                {},
                {text: totalPays, fillColor: '#AAAAAA', alignment: 'center', fontSize: 10}
              ],
              [
                {text: 'SON:', fillColor: '#AAAAAA', alignment: 'right', fontSize: 10}, 
                {
                  text: numberToLetters(parseFloat(totalPays)), 
                  colSpan: 4,
                  fillColor: '#AAAAAA',
                  alignment: 'center',
                  fontSize: 8
                }, {},{},{}
              ]
            ]
          },
          margin: [0, 10, 0, 0]
        },
        debtOrderConf,
        {
          columns: [
            {
              stack: [
                {text: '-------------------------------------------'},
                {text: 'CLIENTE'},
                {text: "".concat(client.fullname).toUpperCase()}
              ],
              style: 'sign',
              margin: [30, 100, 0, 0]
            },{
              stack: [
                {text: '-------------------------------------------'},
                {text: 'RESPONSABLE'},
                {text: "".concat(userName).toUpperCase()}
              ],
              style: 'sign',
              margin: [30, 100, 0, 0]
            }
          ]
        },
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
}

export default PaymentPdfTemplate;