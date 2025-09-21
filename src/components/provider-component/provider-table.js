import React, { useEffect } from 'react';
import RTableComposed from '../common/r-table-composed';
import FormProvider from './provider-form';
import esES from './es_ES.json';

const TableProvider = (props) => {
  // Verificación extrema de props para evitar undefined
  const safeProps = props || {};
  
  // Desestructuración segura con verificación de tipos
  const providers = Array.isArray(safeProps.providers) ? safeProps.providers : [];
  const response = safeProps.response || null;
  const loading = typeof safeProps.loading === 'boolean' ? safeProps.loading : false;
  const onDelete = typeof safeProps.onDelete === 'function' ? safeProps.onDelete : () => {};
  const onSaveProvider = typeof safeProps.onSaveProvider === 'function' ? safeProps.onSaveProvider : () => {};
  const onFetchAllProvider = typeof safeProps.onFetchAllProvider === 'function' ? safeProps.onFetchAllProvider : () => {};

  // Verificación segura de la función onFetchAllProvider
  useEffect(() => {
    onFetchAllProvider();
  }, [onFetchAllProvider]);

  const columns = [{
    title: esES.PROVIDER.ID,
    column: 'id',
    sorter: true,
    isKey: true,
  }, {
    title: esES.PROVIDER.NAME,
    column: 'name',
    sorter: true,
    search: true
  }, {
    title: esES.PROVIDER.NIT,
    column: 'nit',
    sorter: true,
    search: true,
    nullable: true
  }, {
    title: esES.PROVIDER.ADDRESS,
    column: 'address'
  }, {
    title: esES.PROVIDER.PHONE,
    column: 'phone'
  }, {
    title: esES.PROVIDER.SALER,
    column: 'saler'
  }, {
    title: esES.PROVIDER.DESCRIPTION,
    column: 'description'
  }, {
    title: esES.PROVIDER.OPERATION,
    action: true
  }];

  return (
    <RTableComposed
      title={esES.PROVIDER.TITLE}
      form={data => <FormProvider save={onSaveProvider} defaultData={data}/>}
      columns={columns}
      datasources={providers}
      response={response}
      loading={loading}
      onDelete={onDelete}
    />
  );
};

export default TableProvider;