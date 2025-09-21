import React, { useState, useEffect, useMemo } from 'react';
import RTableComposed from '../common/r-table-composed';
import FormTypeUser from './type-user-form';

const TableTypeUser = ({ 
  onFetchAllTypeUser, 
  onSaveTypeUser, 
  typeUsers, 
  response, 
  loading, 
  onDelete 
}) => {
  const [selectedRows, setSelectedRows] = useState([]);

  useEffect(() => {
    onFetchAllTypeUser();
  }, [onFetchAllTypeUser]);

  const columns = useMemo(() => [
    {
      title: 'Nombre',
      column: 'name',
      sorter: true,
      isKey: true,
    },
    {
      title: 'Description',
      column: 'description'
    },
    {
      title: 'Action',
      action: true
    }
  ], []);

  const renderForm = useMemo(() => {
    return (data) => (
      <FormTypeUser 
        save={onSaveTypeUser} 
        defaultData={data}
      />
    );
  }, [onSaveTypeUser]);

  return (
    <RTableComposed
      title="Tipo Usuarios"
      form={renderForm}
      columns={columns}
      datasources={typeUsers}
      response={response}
      loading={loading}
      onDelete={onDelete}
    />
  );
};

export default TableTypeUser;