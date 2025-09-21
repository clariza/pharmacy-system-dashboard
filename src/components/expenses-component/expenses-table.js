import { useEffect } from 'react';
import RTableComposed from '../common/r-table-composed';
import FormExpenses from './expenses-form';
import esES from '../../assets/i18n/es_ES.json';

const TableExpenses = (props) => {
  useEffect(() => {
    props.onFeatchAllReason();
    props.onFetchAllExpenses();
  }, []);

  const columns = [{
    title: esES.EXPENSES.ID,
    column: 'id',
    sorter: true,
    isKey: true,
  }, {
    title: esES.EXPENSES.USER_CODE,
    column: 'user.userName',
    sorter: true,
    search: true
  }, {
    title: esES.EXPENSES.PEOPLE_ASSIGNED,
    column: 'peopleAssigned',
    sorter: true,
    search: true
  }, {
    title: esES.EXPENSES.REASON,
    column: 'reason.name',
    search: true
  }, {
    title: esES.EXPENSES.BRANCH,
    column: 'branch.name',
    sorter: true
  }, {
    title: esES.EXPENSES.AMOUNT,
    column: 'amount',
    sorter: true
  }, {
    title: esES.EXPENSES.DATE,
    column: 'date',
    sorter: true,
    date: true
  }, {
    title: esES.EXPENSES.TIME,
    column: 'time'
  }, {
    title: esES.EXPENSES.DETAILS,
    column: 'details',
  }, {
    title: esES.TABLE.OPERATION,
    action: true
  }];

  return (
    <RTableComposed
      title={esES.EXPENSES.TITLE}
      form={data => <FormExpenses save={props.onSaveExpenses} reasons={props.reasons} defaultData={data} />}
      columns={columns}
      datasources={props.expenses}
      response={props.response}
      loading={props.loading || props.counterRequest > 0}
      onDelete={props.onDelete}
    />
  );
};

export default TableExpenses;