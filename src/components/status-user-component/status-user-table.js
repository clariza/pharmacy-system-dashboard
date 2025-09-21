import { useEffect } from 'react';
import RTableComposed from '../common/r-table-composed';
import FormStateUser from './status-user-form';
import esES from './es_ES.json';

export default function TableStatusUser(props) {
  useEffect(() => {
    props.onFetchAllStatusUser();
  }, []);

  const columns = [{
    title: esES.STATUS_USER.ID,
    column: 'id',
    sorter: true,
    isKey: true,
  }, {
    title: esES.STATUS_USER.STATUS,
    column: 'name'
  }, {
    title: esES.STATUS_USER.DESCRIPTION,
    column: 'description'
  }, {
    title: esES.STATUS_USER.OPERATION,
    action: true
  }];

  return (
    <RTableComposed
      title={esES.STATUS_USER.TITLE}
      form={data => <FormStateUser save={props.onSaveStatusUser} defaultData={data} />}
      columns={columns}
      datasources={props.statusUsers}
      response={props.response}
      loading={props.loading}
      onDelete={props.onDelete}
    />
  );
}