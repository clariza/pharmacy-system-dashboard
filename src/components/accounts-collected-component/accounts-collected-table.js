import React, { useState, useEffect, useMemo } from 'react';
import RTableComposed from '../common/r-table-composed';
import FormAccountCollected from './accounts-collected-form';
import esES from '../../assets/i18n/es_ES.json';

const TableAccountCollected = ({
  onFetchAllAccountCollected,
  onFetchAllClient,
  onSaveAccountCollected,
  onFetchOrdersByClient,
  onDelete,
  accountsCollected,
  ordersClient,
  clients,
  response,
  loading
}) => {
  const [selectedRows, setSelectedRows] = useState([]);

  useEffect(() => {
    onFetchAllAccountCollected();
    onFetchAllClient();
  }, [onFetchAllAccountCollected, onFetchAllClient]);

  const columns = useMemo(() => [
    {
      title: esES.CLIENT_ACCOUNT.CODE,
      column: 'id',
      sorter: true,
      search: true,
      isKey: true
    },
    {
      title: esES.CLIENT_ACCOUNT.ORDER,
      column: 'idOrder',
      sorter: true,
      search: true
    },
    {
      title: esES.CLIENT_ACCOUNT.CLIENT_FIRSTNAME,
      column: 'client.firstname',
      sorter: true,
      search: true
    },
    {
      title: esES.CLIENT_ACCOUNT.CLIENT_LASTNAME,
      column: 'client.lastname',
      sorter: true,
      search: true
    },
    {
      title: esES.CLIENT_ACCOUNT.AMOUNT,
      column: 'amount',
      sorter: true
    },
    {
      title: esES.CLIENT_ACCOUNT.STATUS,
      column: 'status'
    },
    {
      title: esES.CLIENT_ACCOUNT.DESCRIPTION,
      column: 'description'
    },
    {
      title: esES.TABLE.OPERATION,
      action: true
    }
  ], []);

  const renderForm = (data) => (
    <FormAccountCollected
      save={onSaveAccountCollected}
      onFetchOrdersByClient={onFetchOrdersByClient}
      ordersClient={ordersClient}
      clients={clients}
      defaultData={data}
    />
  );

  return (
    <RTableComposed
      title={esES.CLIENT_ACCOUNT.TITLE_COLLECTED}
      form={renderForm}
      columns={columns}
      datasources={accountsCollected}
      response={response}
      loading={loading}
      onDelete={onDelete}
    />
  );
};

export default TableAccountCollected;