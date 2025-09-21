import React, { useState, useEffect, useMemo, useCallback } from 'react';
import RTableComposed from '../common/r-table-composed';
import FormUnit from './unit-form';
import esES from './es_ES.json';

const TableUnit = ({
  onFetchAllUnit,
  onSaveUnit,
  units,
  response,
  loading,
  onDelete
}) => {
  const [selectedRows, setSelectedRows] = useState([]);

  useEffect(() => {
    onFetchAllUnit();
  }, [onFetchAllUnit]);

  const columns = useMemo(() => [
    {
      title: esES.UNIT.ID,
      column: 'id',
      sorter: true,
      isKey: true,
    },
    {
      title: esES.UNIT.NAME,
      column: 'name',
      sorter: true,
      search: true
    },
    {
      title: esES.UNIT.DESCRIPTION,
      column: 'description'
    },
    {
      title: esES.UNIT.OPERATION,
      action: true
    }
  ], []);

  const renderForm = useCallback((data) => (
    <FormUnit 
      save={onSaveUnit} 
      defaultData={data}
    />
  ), [onSaveUnit]);

  const getColorEngine = useCallback(() => {
    // Implementar lógica de color si es necesaria
    // Esta función no estaba implementada en el código original
    return undefined;
  }, []);

  return (
    <RTableComposed
      title={esES.UNIT.TITLE}
      form={renderForm}
      columns={columns}
      datasources={units}
      response={response}
      loading={loading}
      color={getColorEngine}
      onDelete={onDelete}
    />
  );
};

export default TableUnit;