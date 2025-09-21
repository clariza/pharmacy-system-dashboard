import React, { useState, useEffect, useMemo } from 'react';
import RTableComposed from '../common/r-table-composed';
import FormAccountReceivable from './accounts-receivable-form';
import esES from '../../assets/i18n/es_ES.json';

const TableAccountReceivable = ({
  onFetchAllAccountReceivable,
  onFetchAllClient,
  onFetchOrdersByClient,
  onSaveAccountReceivable,
  onDelete,
  accountsReceivable,
  clients,
  ordersClient,
  response,
  loading
}) => {
  const [selectedRows, setSelectedRows] = useState([]);

  // Efecto para cargar datos iniciales
  useEffect(() => {
    onFetchAllAccountReceivable?.();
    onFetchAllClient?.();
  }, [onFetchAllAccountReceivable, onFetchAllClient]);

  // Memoización de las columnas para evitar re-creaciones innecesarias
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

  // Función para renderizar el formulario
  const renderForm = (data) => (
    <FormAccountReceivable 
      onFetchOrdersByClient={onFetchOrdersByClient}
      save={onSaveAccountReceivable} 
      ordersClient={ordersClient} 
      clients={clients} 
      defaultData={data}
    />
  );

  return (
    <RTableComposed
      title={esES.CLIENT_ACCOUNT.TITLE_RECEIVABLE}
      form={renderForm}
      columns={columns}
      datasources={accountsReceivable}
      response={response}
      loading={loading}
      onDelete={onDelete}
      selectedRows={selectedRows}
      onSelectedRowsChange={setSelectedRows}
    />
  );
};

export default TableAccountReceivable;