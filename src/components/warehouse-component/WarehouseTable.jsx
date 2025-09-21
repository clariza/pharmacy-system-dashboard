import React, { useEffect, useMemo, useCallback } from 'react';
import RTableComposed from '../common/r-table-composed';
import WarehouseForm from './WarehouseForm';
import esES from './es_ES.json';

const WarehouseTable = ({
  onFetchAllWarehouse,
  onSaveWarehouse,
  warehouses,
  response,
  loading,
  onDelete
}) => {
  
  useEffect(() => {
    onFetchAllWarehouse();
  }, [onFetchAllWarehouse]);

  const columns = useMemo(() => [
    {
      title: esES.WAREHOUSE.ID,
      column: 'id',
      sorter: true,
      isKey: true,
    },
    {
      title: esES.WAREHOUSE.NAME,
      column: 'name',
      sorter: true,
      search: true
    },
    {
      title: esES.WAREHOUSE.ADDRESS,
      column: 'address'
    },
    {
      title: esES.WAREHOUSE.PHONE,
      column: 'phone'
    },
    {
      title: esES.WAREHOUSE.DESCRIPTION,
      column: 'description'
    },
    {
      title: esES.WAREHOUSE.OPERATION,
      action: true
    }
  ], []);

  const renderForm = useCallback((data) => (
    <WarehouseForm 
      save={onSaveWarehouse} 
      defaultData={data}
    />
  ), [onSaveWarehouse]);

  return (
    <RTableComposed
      title={esES.WAREHOUSE.TITLE}
      form={renderForm}
      columns={columns}
      datasources={warehouses}
      response={response}
      loading={loading}
      onDelete={onDelete}
    />
  );
};

export default WarehouseTable;