import React, { useEffect } from 'react';
import RTableComposed from '../common/r-table-composed';
import FormClient from './client-form';
import esES from './es_ES.json';

const TableClient = (props) => {
  useEffect(() => {
    props.onFetchAllClient();
    props.onFetchAllTypeClient();
  }, [props.onFetchAllClient, props.onFetchAllTypeClient]);

  const columns = [{
    title: esES.CLIENT.ID,
    column: 'id',
    sorter: true,
    search: true,
    isKey: true,
  }, {
    title: esES.CLIENT.NAME,
    column: 'name',
    sorter: true,
    search: true
  }, {
    title: esES.CLIENT.DOCUMENT,
    column: 'documentIdentifier',
    search: true,
    sorter: true,
    nullable: true
  }, {
    title: esES.CLIENT.TYPE,
    column: 'type.name',
    sorter: true,
    nullable: true
  }, {
    title: esES.CLIENT.ADDRESS,
    column: 'address'
  }, {
    title: esES.CLIENT.PHONE,
    column: 'phone'
  }, {
    title: esES.CLIENT.EMAIL,
    column: 'email'
  }, {
    title: esES.CLIENT.OPERATION,
    action: true
  }];

  return (
    <RTableComposed
      title={esES.CLIENT.TITLE}
      form={data => (
        <FormClient 
          save={props.onSaveClient} 
          typeClients={props.typeClients}
          defaultData={data}
        />
      )}
      columns={columns}
      datasources={props.clients}
      response={props.response}
      loading={props.loading}
      onDelete={props.onDelete}
    />
  );
};

export default TableClient;