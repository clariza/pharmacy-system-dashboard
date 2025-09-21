import { useEffect } from 'react';
import RTableComposed from '../common/r-table-composed';
import FormTypeClient from './type-client-form';
import esES from './es_ES.json';

function TableTypeClient({ onFetchAllTypeClient, onSaveTypeClient, onDelete, typeClients, response, loading }) {
  useEffect(() => {
    onFetchAllTypeClient();
  }, []);

  const columns = [{
    title: esES.CLIENT_TYPE.ID,
    column: 'id',
    sorter: true,
    isKey: true,
  }, {
    title: esES.CLIENT_TYPE.NAME,
    column: 'name',
    sorter: true,
    search: true
  }, {
    title: esES.CLIENT_TYPE.DISCOUNT,
    column: 'discount',
    sorter: true
  }, {
    title: esES.CLIENT_TYPE.DESCRIPTION,
    column: 'description'
  }, {
    title: esES.CLIENT_TYPE.OPERATION,
    action: true
  }];

  return (
    <RTableComposed
      title={esES.CLIENT_TYPE.TITLE}
      form={data => <FormTypeClient save={onSaveTypeClient} defaultData={data} />}
      columns={columns}
      datasources={typeClients}
      response={response}
      loading={loading}
      onDelete={onDelete}
    />
  );
}

export default TableTypeClient;