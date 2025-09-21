import React, { useEffect } from 'react';
import RTableComposed from '../common/r-table-composed';
import FormUser from './user-form';
import esES from './es_ES.json';

const TableUser = (props) => {
  const {
    onFetchAllUser,
    onFetchAllRole,
    onFetchAllStatusUser,
    onFetchAllWarehouse,
    roles,
    statusUsers,
    warehouses,
    users,
    response,
    loading,
    onSaveUser,
    onDelete
  } = props;

  useEffect(() => {
    // Verificar que las funciones existan antes de llamarlas
    if (typeof onFetchAllUser === 'function') {
      onFetchAllUser();
    } else {
      console.error('onFetchAllUser is not a function');
    }
    
    if (typeof onFetchAllRole === 'function') {
      onFetchAllRole(false);
    } else {
      console.error('onFetchAllRole is not a function');
    }
    
    if (typeof onFetchAllStatusUser === 'function') {
      onFetchAllStatusUser(false);
    } else {
      console.error('onFetchAllStatusUser is not a function');
    }
    
    if (typeof onFetchAllWarehouse === 'function') {
      onFetchAllWarehouse(false);
    } else {
      console.error('onFetchAllWarehouse is not a function');
    }
  }, [onFetchAllUser, onFetchAllRole, onFetchAllStatusUser, onFetchAllWarehouse]);

  const columns = [
    {
      title: esES.USER.ID,
      column: 'id',
      sorter: true,
      isKey: true,
    }, 
    {
      title: esES.USER.NAME,
      column: 'name',
      search: true,
      sorter: true
    }, 
    {
      title: esES.USER.USERNAME,
      column: 'username',
      sorter: true,
      search: true
    }, 
    {
      title: esES.USER.ROLE,
      column: 'role.name',
      sorter: true
    }, 
    {
      title: esES.USER.WAREHOUSE,
      column: 'warehouse.name',
      sorter: true
    }, 
    {
      title: esES.USER.STATUS,
      column: 'status.name',
      sorter: true
    }, 
    {
      title: esES.USER.ADDRESS,
      column: 'address'
    }, 
    {
      title: esES.USER.PHONE,
      column: 'phone'
    }, 
    {
      title: esES.USER.OPERATION,
      action: true
    },
  ];

  return (
    <RTableComposed
      title={esES.USER.TITLE}
      form={data => (
        <FormUser 
          roles={roles || []} 
          statusUsers={statusUsers || []} 
          warehouses={warehouses || []} 
          save={onSaveUser} 
          defaultData={data}
        />
      )}
      columns={columns}
      datasources={users || []}
      response={response}
      loading={loading}
      onDelete={onDelete}
    />
  );
};

export default TableUser;