import React, { useEffect } from 'react'
import { Button, Tooltip } from 'antd'
import { PrinterOutlined } from '@ant-design/icons';
import RTable from './../common/r-table'
import CloseCashierPdfTemplate from './close-cashier-pdf-template'
import pdfMake from "pdfmake/build/pdfmake";
import * as pdfFonts from "pdfmake/build/vfs_fonts"

// Asignación segura de fuentes para pdfmake
pdfMake.vfs = pdfFonts.pdfMake ? pdfMake.vfs = pdfFonts.pdfMake.vfs : pdfMake.vfs = pdfFonts.vfs;

const ButtonGroup = Button.Group

export default function TabCloseCashierTable(props) {
  const [user, setUser] = React.useState(null);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    setUser(userData);
    
    if (userData && userData.warehouseId) {
      props.onFetchAllCloseCashiers(userData.warehouseId);
    }
  }, [props.onFetchAllCloseCashiers]);

  const columns = [{
    title: 'Id',
    column: 'id',
    sorter: true,
    isKey: true,
  }, {
    title: 'Usuario',
    column: 'user.name',
    sorter: true,
    search: true
  }, {
    title: 'Almacen',
    column: 'warehouse.name',
    sorter: true,
    search: true
  }, {
    title: 'Fecha Inicio',
    column: 'start_date',
    sorter: true,
    datetime: true
  }, {
    title: 'Fecha Fin',
    column: 'end_date',
    sorter: true,
    datetime: true
  }, {
    title: 'Monto',
    column: 'amount',
    sorter: true
  }, {
    title: 'Imprimir',
    custom: true
  }]

  function customCell(value) {
    return (
      <ButtonGroup>
        <Tooltip placement="left" title="Imprimir">
          <Button 
            size="small" 
            ghost 
            type="primary" 
            onClick={() => onClickPrint(value)}
            icon={<PrinterOutlined />}
          />
        </Tooltip>
      </ButtonGroup>
    )
  }

  function onClickPrint(closeCashierRecord) {
    const userName = user ? user.name : 'Usuario';
    const template = new CloseCashierPdfTemplate(closeCashierRecord, userName);
    pdfMake.createPdf(template.docDefinition).open();
  }

  return (
    <RTable
      title="Cierres de caja"
      columns={columns}
      datasources={props.closeCashiers}
      loading={props.loading}
      custom={customCell}
    />
  )
}