import pdfMake from 'pdfmake/build/pdfmake';
import * as pdfFonts from 'pdfmake/build/vfs_fonts';
// import textLogo from '../../assets/images/textLogo';
import { numberToLetters } from '../common/r-util';
import moment from 'moment';

// Asignación segura de fuentes para pdfmake - FORMA CORREGIDA
pdfMake.vfs = pdfFonts.pdfMake ? pdfFonts.pdfMake.vfs : pdfFonts.vfs;

class IncomePdfTemplate {
  constructor(income) {
    this.docDefinition = this.getTemplate(income);
  }

  getTemplate(income) {
    return {
      info: {
        title: 'COMPROBANTE DE INGRESO - '.concat(moment(income.date).format('LLLL'), ' - ', income.id),
        author: 'Admin'
      },
      content: [
        {
          table: {
            widths: [ 'auto', '*', 'auto' ],
            body: [
              [
                {
                  width: 'auto',
                  stack: [
                    {columns: [{width: 150, height: 40, /* image: textLogo, */ margin: [5, 5] }]}, // Logo comentado temporalmente
                    {columns: [{width: 'auto', text: 'Central:', bold: true}, {width: '*', text: 'Av. Ayacucho Nº 1634 Telf: 4554541 - 4522237'}], columnGap: 3},
                    {columns: [{width: 'auto', text: 'Fábrica:', bold: true}, {width: '*', text: 'Av. Belgica (Valle Hermoso) Telf/Fax: 4237257 - 4761748'}], columnGap: 3},
                    {columns: [{width: 'auto', text: 'Sucursal Punata:', bold: true}, {width: '*', text: 'Av. Mayor Rocha s/n Telf: 4577205'}], columnGap: 3},
                    {columns: [{width: 'auto', text: 'Sucursal Sacaba:', bold: true}, {width: '*', text: 'Calle Sucre Telf: 4701604'}], columnGap: 3},
                    {columns: [{width: 'auto', text: 'Página Web:', bold: true}, 
                      {width: '*', text: 'www.mafume.com'}, 
                      {width: 'auto', text: 'e-mail:', bold: true}, 
                      {width: '*', text: 'info@mafume.com'}], columnGap: 3},
                    'Cochabamba - Bolivia'
                  ],
                  style: 'branchHeader'
                },
                {
                  width: 'auto',
                  stack: [
                    {columns: [{text: 'COMPROBANTE DE INGRESO', style: 'title'}]},
                    {columns: [{text: 'Documento de control interno', style: 'title_small'}]},
                    {columns: [{text: 'EXIJA SU FACTURA', style: 'title_small'}]},
                    {columns: [{text: 'Nº '.concat(income.id), style: 'title'}]}
                  ],
                  alignment: 'center',
                  margin: [ 0, 0, 0, 0 ]
                },
                {
                  width: 'auto',
                  stack: [
                    {columns: [{text: 'Versión: ', bold: true, fontSize: 10}, {width: '*', text: '0', fontSize: 10}]},
                    {columns: [{text: '______________________________', fontSize: 10}],margin: [0, 0, 0, 3]},
                    {columns: [{text: 'Código: ', bold: true, fontSize: 10}, {width: '*', text: 'P-SGC-003-F01', fontSize: 10}]},
                    {columns: [{text: '______________________________', fontSize: 10}],margin: [0, 0, 0, 3]},
                    {columns: [
                            {text: '    DÍA    ', alignment: 'center', width: '*', fontSize: 12, bold: true}, 
                            {text: '    MES    ', alignment: 'center', width: '*', fontSize: 12, bold: true}, 
                            {text: '    AÑO    ', alignment: 'center', width: '*', fontSize: 12, bold: true}], 
                          background: '#AAAAAA'},
                    {columns: [
                            {text: moment(income.date).format('DD'), alignment: 'center', fontSize: 12},
                            {text: moment(income.date).format('MMMM'), alignment: 'center', fontSize: 12}, 
                            {text: moment(income.date).format('YYYY'), alignment: 'center', fontSize: 12}]}
                  ],
                  alignment: 'center',
                  margin: [ 0, 10, 0, 0 ]
                }
              ]
            ]
          },
          margin: [0, 10, 0, 0]
        }, {
          stack: [
            { columns: [{text: 'RECIBIDO DE:', width: 120, style: 'clientTitle'}, {text: income.peopleAssigned || '', style: 'clientValue'}] },
            { columns: [{text: 'CANCELADO A:', width: 120, style: 'clientTitle'}, {text: ''.concat(income.user.firstName, ' ', income.user.lastName) || '', style: 'clientValue'}] },
            { columns: [{text: 'POR CONCEPTO DE:', width: 120, style: 'clientTitle'}, {text: income.reason.description || '', style: 'clientValue'}] }
          ],
          margin: [0, 14, 0, 0]
        }, {
          stack: [
            { columns: [
              {text: 'SON:', width: 40, bold: true, fontSize: '11', alignment: 'left'},
              {text: income.amount || '', width: 100, fontSize: '10', alignment: 'left'},
              {text: numberToLetters(parseFloat(income.amount)), alignment: 'left', fontSize: 10}
            ],
            columnGap: 3,
            margin: [0, 20, 0, 0]
          }]
        },
        {
          width: 'auto',
          stack: [{
            columns: [{width: 'auto', text: 'OBSERVACIONES:', bold: true, fontSize: '11'}],
            columnGap: 3,
            margin: [0, 20, 0, 0]
          }]
        },
        {
          width: 'auto',
          stack: [{
            columns: [{width: '*', text: income.details, fontSize: '10'}], 
            columnGap: 3,
            margin: [10, 5, 0, 30]
          }]
        },
        {
          columns: [
            {
              stack: [
                {text: 'NOTA:', bold: true},
                ` - PARA EL ENVIO Y/O ENTREGA DE SU PRODUCTO DEBERA SER CANCELADO EL TOTAL DEL MISMO.
                  - LOS PRECIOS SON FACTURADOS E INCLUYEN IMPUESTOS DE LEY.
                  - EL PRECIO OFERTADO ES PUESTO EN OBRA (RADIO URBANO DE 50 KM) A 10 METROS DEL VEHICULO DE DESCARGA Y NO INCLUYE INSTALACION.
                  - UNA VEZ TOMADAS LAS ESPECIFICACIONES, LA EMPRESA NO SE RESPONSABILIZA POR MODIFICACIONES POSTERIORES EN SU PEDIDO.
                  - LA EMPRESA SOLO SE HACE RESPONSABLE DE SU PRODUCTO POR 30 DIAS, PASADO ESE PERIODO NO SE ACEPTAN RECLAMOS.
                  LA PIEDRA POR SER UN PRODUCTO NATURAL, ESTA SUJETO A VARIACIONES NATURALES DE COLOR Y TEXTURA, PUEDE VERIFICAR EN LA FABRICA.
                `
              ],
              style: 'policy',
              margin: [0, 0, 5, 0],
              width: 254
            }, 
            {
              table: {
                widths: [ '*', '*'],
                body: [
                  [
                    {text: 'RECIBI CONFORME', style: 'rowHeader', alignment: 'center'}, 
                    {text: 'ENTREGUE CONFORME', style: 'rowHeader', alignment: 'center'}
                  ], 
                  [
                    {text: '', alignment: 'center', margin: [0, 60, 0, 0]}, 
                    {text: '', alignment: 'center', margin: [0, 60, 0, 0]}
                  ],
                  [
                    {text: 'CAJA - VENTAS', alignment: 'center', fontSize: 10}, 
                    {text: 'CLIENTE', alignment: 'center', fontSize: 10}
                  ]
                ],
                alignment: 'center'
              }
            }
          ]
        },
      ],
      styles: {
        branchHeader: {
          fontSize: 6
        },
        title: {
          fontSize: 18,
          bold: true,
          alignment: 'center'
        },
        title_small: {
          fontSize: 12,
          bold: true,
          alignment: 'center'
        },
        clientTitle: {
          fontSize: 11,
          bold: true
        },
        clientValue: {
          fontSize: 11,
          bold: false,
          alignment: 'left'
        },
        rowHeader: {
          bold: true, 
          fillColor: '#AAAAAA', 
          fontSize: 10, 
          alignment: 'left'
        },
        policy: {
          fontSize: 7,
          alignment: 'justify'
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
      }
    };
  }
}

export default IncomePdfTemplate;