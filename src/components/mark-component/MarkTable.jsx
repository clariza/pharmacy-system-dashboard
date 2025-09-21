import React from 'react'
import { useEffect } from 'react'
import RTableComposed from '../common/r-table-composed'
import MarkForm from './MarkForm'
import esES from './es_ES.json'

const columns = [{
  title: esES.MARK.ID,
  column: 'id',
  sorter: true,
  isKey: true,
}, {
  title: esES.MARK.NAME,
  column: 'name',
  sorter: true,
  search: true
}, {
  title: esES.MARK.DESCRIPTION,
  column: 'description'
}, {
  title: esES.MARK.OPERATION,
  action: true
}]

function MarkTable (props) {
  useEffect(() => {
    props.onFetchAllMark()
  }, [])

  return (
    <RTableComposed
      title={esES.MARK.TITLE}
      form={data => <MarkForm save={props.onSaveMark} defaultData={data} />}
      columns={columns}
      datasources={props.marks}
      response={props.response}
      loading={props.loading}
      onDelete={props.onDelete}>
    </RTableComposed>
  )
}

export default MarkTable
