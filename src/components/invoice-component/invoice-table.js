import React, { useState, useEffect, useRef } from 'react'; // Añadir useRef
import { Row, Col, Divider, Spin, message } from 'antd';
import RTable from '../common/r-table';
import esES from '../../assets/i18n/es_ES.json';
import equal from 'fast-deep-equal';

const TIME_DISPLAY_SUCCESS_MESSAGES = 1;

const TableInvoice = (props) => {
  const [selectedRows, setSelectedRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [invoices, setInvoices] = useState([]);
  const prevPropsRef = useRef(); // Crear referencia para prevProps

  useEffect(() => {
    props.onFetchAllInvoice();
    props.onFetchAllOrder();
    props.onFetchAllInvoiceConfig();
  }, []);

  useEffect(() => {
    const prevProps = prevPropsRef.current; // Obtener valor anterior
    if (!equal(props.response, prevProps?.response)) {
      displayResponseMessage(props.response);
    }

    if (!equal(props.loading, prevProps?.loading)) {
      setLoading(props.loading);
    }

    if (!equal(props.invoices, prevProps?.invoices)) {
      formatInvoices();
    }

    prevPropsRef.current = props; // Actualizar referencia después de cada efecto
  }, [props.response, props.loading, props.invoices]);

  const formatInvoices = () => {
    const result = [];
    if (props.invoices && Array.isArray(props.invoices) && 
      props.invoices.length > 0) {
      props.invoices.forEach(invoice => {
        result.push({...invoice});
      });
    }
    setInvoices(result);
  };

  const displayResponseMessage = (response) => {
    if (response?.status === 201 || response?.status === 204) {
      message.success(response.message, TIME_DISPLAY_SUCCESS_MESSAGES);
    }
  };

  // Definir valores por defecto o usar los pasados por props
  const customCell = props.customCell || (() => {}); // Valor por defecto si no viene en props
  const rowSelection = props.rowSelection || undefined;
  const showEdit = props.onEdit || (() => {}); // Valor por defecto
  const showTableSetting = props.isBoxVisible || false; // Valor por defecto

  const columns = [{
    title: esES.INVOICE.ID,
    column: 'id',
    sorter: true,
    isKey: true,
  },{
    title: esES.INVOICE.ORDER_ID,
    column: 'idOrder',
    sorter: true,
    search: true,
  }, {
    title: esES.INVOICE.INVOICE_NUMBER,
    column: 'number',
    sorter: true,
    search: true
  }, {
    title: esES.INVOICE.WORK_TYPE,
    column: 'invoiceConfig.workType',
    sorter: true
  },{
    title: esES.INVOICE.DATE,
    column: 'date',
    date: true,
    sorter: true
  }, {
    title: esES.INVOICE.CLIENT_NAME,
    column: 'client',
    sorter: true,
    search: true
  }, {
    title: esES.INVOICE.NIT_CI,
    column: 'document',
    sorter: true,
    search: true
  }, {
    title: esES.INVOICE.LAST_PRICE,
    column: 'lastPrice',
    sorter: true
  },  {
    title: esES.INVOICE.STATUS,
    column: 'status',
    sorter: true
  }];

  return (
    <Row justify="center">
      <Col xs={24} sm={24} md={24} lg={24} xl={24}>
        <h2>{esES.INVOICE.TITLE}</h2>
        <Row><Col><Divider/></Col></Row>
        <Row>
          <Col>
            <Spin tip={esES.TABLE.SPINNER} spinning={loading}>
              <RTable 
                custom={customCell}
                columns={columns}
                data={invoices}
                rowSelection={rowSelection}
                onDelete={props.onDelete}
                onEdit={showEdit}
                isBoxVisible={showTableSetting}
              />
            </Spin>
          </Col>
        </Row>
      </Col>
    </Row>
  );
};

export default TableInvoice;