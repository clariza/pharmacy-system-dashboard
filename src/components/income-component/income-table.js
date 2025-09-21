import { useState, useEffect } from 'react';
import { Button, Tooltip } from 'antd';
import { PrinterOutlined, FormOutlined } from '@ant-design/icons';
import RTableComposed from '../common/r-table-composed';
import FormIncome from './income-form';
import esES from '../../assets/i18n/es_ES.json';

import IncomePdfTemplate from './income-pdf-template';

import * as pdfMake from "pdfmake/build/pdfmake";

const ButtonGroup = Button.Group;

const TableIncome = (props) => {
  const [selectedRows, setSelectedRows] = useState([]);
  const [editData, setEditData] = useState(null);

  useEffect(() => {
    props.onFeatchAllReason();
    props.onFetchAllIncome();
  }, []);

  const customCell = (value) => {
    return (
      <ButtonGroup>
        <Tooltip placement="left" title={esES.INCOME.TABLE.BUTTONS.PRINT}>
          <Button size="small" ghost type="primary" onClick={() => onClickPreview(value)}>
            <PrinterOutlined />
          </Button>
        </Tooltip>
        <Tooltip placement="bottom" title={esES.INCOME.TABLE.BUTTONS.EDIT}>
          <Button size="small" ghost type="primary" onClick={() => onClickEdit(value)}>
            <FormOutlined />
          </Button>
        </Tooltip>
      </ButtonGroup>
    );
  };

  const onClickEdit = (income) => {
    // We are adding an idTime in order to send an unique object to child, 
    // and open every time the drawer
    setEditData({...income, idTime: new Date().getTime() });
  };

  const onClickPreview = (income) => {
    const template = new IncomePdfTemplate(income);
    pdfMake.createPdf(template.docDefinition).open();
  };

  const columns = [{
    title: esES.INCOME.ID,
    column: 'id',
    sorter: true,
    isKey: true,
  }, {
    title: esES.INCOME.USER_CODE,
    column: 'user.userName',
    sorter: true,
    search: true
  }, {
    title: esES.INCOME.PEOPLE_ASSIGNED,
    column: 'peopleAssigned',
    sorter: true,
    search: true
  }, {
    title: esES.INCOME.REASON,
    column: 'reason.name',
    search: true
  }, {
    title: esES.INCOME.BRANCH,
    column: 'branch.name',
    sorter: true
  }, {
    title: esES.INCOME.AMOUNT,
    column: 'amount',
    sorter: true
  }, {
    title: esES.INCOME.DATE,
    column: 'date',
    sorter: true,
    date: true
  }, {
    title: esES.INCOME.TIME,
    column: 'time'
  }, {
    title: esES.INCOME.DETAILS,
    column: 'details',
  }, {
    title: esES.TABLE.OPERATION,
    custom: true
  }];

  return (
    <RTableComposed
      title={esES.INCOME.TITLE}
      form={data => <FormIncome save={props.onSaveIncome} reasons={props.reasons} defaultData={data}/>}
      columns={columns}
      datasources={props.incomes}
      response={props.response}
      loading={props.loading || props.counterRequest > 0}
      editData={editData}
      onDelete={props.onDelete}
      custom={customCell}
    />
  );
};

export default TableIncome;