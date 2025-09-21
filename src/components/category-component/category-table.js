import React, { useEffect } from 'react';
import RTableComposed from '../common/r-table-composed';
import FormCategory from './category-form';
import esES from './es_ES.json';

const TableCategory = (props) => {
  useEffect(() => {
    props.onFetchAllCategory();
  }, [props.onFetchAllCategory]);

  const columns = [{
    title: esES.CATEGORY.ID,
    column: 'id',
    sorter: true,
    isKey: true,
  }, {
    title: esES.CATEGORY.NAME,
    column: 'name',
    sorter: true,
    search: true
  }, {
    title: esES.CATEGORY.DESCRIPTION,
    column: 'description'
  }, {
    title: esES.CATEGORY.OPERATION,
    action: true
  }];

  return (
    <RTableComposed
      title={esES.CATEGORY.TITLE}
      form={data => <FormCategory 
        save={props.onSaveCategory} 
        defaultData={data}/>}
      columns={columns}
      datasources={props.categories}
      response={props.response}
      loading={props.loading}
      onDelete={props.onDelete}
    />
  );
};

export default TableCategory;