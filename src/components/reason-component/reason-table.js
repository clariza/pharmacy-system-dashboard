import React, { useEffect } from 'react';
import RTableComposed from '../common/r-table-composed';
import FormReason from './reason-form';
import esES from '../../assets/i18n/es_ES.json';

const TableReason = (props) => {
  // Desestructuración segura de props con valores por defecto
  const { 
    reasons = [], 
    response = null, 
    loading = false, 
    onDelete = () => {}, 
    onSaveReason = () => {}, 
    onFetchAllReason = () => {} 
  } = props || {};

  // Ejecutar onFetchAllReason al montar el componente
  useEffect(() => {
    if (typeof onFetchAllReason === 'function') {
      onFetchAllReason();
    } else {
      console.error('onFetchAllReason is not a function');
    }
  }, [onFetchAllReason]);

  const columns = [{
    title: esES.REASON.ID,
    column: 'id',
    sorter: true,
    isKey: true,
  }, {
    title: esES.REASON.NAME,
    column: 'name',
    sorter: true,
    search: true
  }, {
    title: esES.REASON.DESCRIPTION,
    column: 'description'
  }, {
    title: esES.TABLE.OPERATION,
    action: true
  }];

  return (
    <RTableComposed
      title={esES.REASON.TITLE}
      form={data => <FormReason save={onSaveReason} defaultData={data}/>}
      columns={columns}
      datasources={reasons}
      response={response}
      loading={loading}
      onDelete={onDelete}
    />
  );
};

export default TableReason;