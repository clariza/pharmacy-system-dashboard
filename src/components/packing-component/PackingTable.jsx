import React, { useEffect } from 'react';
import RTableComposed from '../common/r-table-composed';
import PackingForm from './PackingForm';
import esES from './es_ES.json';

const columns = [{
  title: esES.PACKING.ID,
  column: 'id',
  sorter: true,
  isKey: true,
}, {
  title: esES.PACKING.NAME,
  column: 'name',
  sorter: true,
  search: true
}, {
  title: esES.PACKING.DESCRIPTION,
  column: 'description'
}, {
  title: esES.PACKING.OPERATION,
  action: true
}];

function PackingTable(props) {
  useEffect(() => {
    props.onFetchAllPacking();
  }, [props.onFetchAllPacking]);

  return (
    <RTableComposed
      title={esES.PACKING.TITLE}
      form={(data) => <PackingForm save={props.onSavePacking} defaultData={data} />}
      columns={columns}
      datasources={props.packings}
      response={props.response}
      loading={props.loading}
      onDelete={props.onDelete}
    />
  );
}

export default PackingTable;