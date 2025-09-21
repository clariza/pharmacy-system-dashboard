import React, { useState, useRef, useEffect } from 'react';
import { Table, Button, Tag, Input, Popconfirm, Tooltip, Select } from 'antd';
import { 
  SearchOutlined, 
  FormOutlined, 
  QuestionCircleOutlined, 
  DeleteOutlined 
} from '@ant-design/icons';
import moment from 'moment';
import Highlighter from 'react-highlight-words';
import esES from '../../assets/i18n/es_ES.json';
import './r-table.css';

const { Option } = Select;
const DEFAULT_PAGE_SIZE = 10;

const RTable = (props) => {
  const [filteredInfo, setFilteredInfo] = useState(null);
  const [sortedInfo, setSortedInfo] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [pageSize, setPageSize] = useState(props.pageSize && !isNaN(props.pageSize) ? props.pageSize : DEFAULT_PAGE_SIZE);
  const [columns, setColumns] = useState([]);
  const searchInput = useRef(null);
  const columnKeyRef = useRef(null);

  const getColumnSearchProps = (dataIndex) => ({
    filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
      <div style={{ padding: 8 }}>
        <Input
          ref={searchInput}
          placeholder={esES.TABLE.INPUTS.SEARCH}
          value={selectedKeys[0]}
          onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
          onPressEnter={() => handleSearch(selectedKeys, confirm)}
          style={{ width: 188, marginBottom: 8, display: 'block' }}
        />
        <Button
          type="primary"
          onClick={() => handleSearch(selectedKeys, confirm)}
          icon={<SearchOutlined />}
          size="small"
          style={{ width: 90, marginRight: 8 }}
        >
          {esES.TABLE.BUTTONS.SEARCH}
        </Button>
        <Button
          onClick={() => handleReset(clearFilters)}
          size="small"
          style={{ width: 90 }}
        >
          {esES.TABLE.BUTTONS.RESET}
        </Button>
      </div>
    ),
    filterIcon: (filtered) => (
      <SearchOutlined style={{ fontSize: '15px', color: filtered ? '#1890ff' : undefined }} />
    ),
    onFilter: (value, record) => {
      if (dataIndex && dataIndex.indexOf('.') > -1) {
        return getNestedValue(record, dataIndex)
          .toLowerCase()
          .includes(value.toLowerCase());
      }
      return String(record[dataIndex] || '')
        .toLowerCase()
        .includes(value.toLowerCase());
    },
    onFilterDropdownVisibleChange: (visible) => {
      if (visible) {
        setTimeout(() => searchInput.current?.select());
      }
    },
    render: (text) => (
      <Highlighter
        highlightStyle={{ backgroundColor: '#ffc069', padding: 0 }}
        searchWords={[searchText]}
        autoEscape
        textToHighlight={String(text)}
      />
    ),
  });

  const parseColumns = (columns) => {
    if (!columns || !Array.isArray(columns)) return [];

    return columns.map((c) => {
      const column = { ...c };
      column.dataIndex = column.column;
      column.key = column.column;
      column.className = 'column-r-table';

      if (column.isKey) {
        columnKeyRef.current = column.column;
      }

      if (column.sorter) {
        column.sorter = (a, b) => {
          let aValue = a[column.key];
          let bValue = b[column.key];

          if (column.key.indexOf('.') > -1) {
            aValue = getNestedValue(a, column.key);
            bValue = getNestedValue(b, column.key);
          }

          if (!isNaN(aValue - 0) && !isNaN(bValue - 0)) {
            return aValue - bValue;
          } else if (Date.parse(aValue) && Date.parse(bValue)) {
            return new Date(aValue) - new Date(bValue);
          } else {
            return String(aValue || '').localeCompare(String(bValue || ''));
          }
        };
        column.sortDirections = ['descend', 'ascend'];
      }

      if (column.search) {
        Object.assign(column, getColumnSearchProps(column.column));
      }

      if (column.color && props.color) {
        column.render = (value) => (
          <Tag color={props.color(value)} key={value}>
            {String(value).toUpperCase()}
          </Tag>
        );
      }

      if (column.nullable) {
        column.render = (value) => value;
      }

      if (column.action) {
        column.render = (text, record) => (
          <div className="button-group-actions">
            <Tooltip placement="left" title={esES.TABLE.BUTTONS.EDIT}>
              <Button size="small" ghost type="primary" onClick={() => props.onEdit(record)}>
                <FormOutlined />
              </Button>
            </Tooltip>
            <Popconfirm
              title={esES.TABLE.MODAL.DELETE_CONFIRMATION_TITLE}
              icon={<QuestionCircleOutlined style={{ color: 'red' }} />}
              okType="danger"
              onConfirm={() => props.onDelete(record[columnKeyRef.current])}
            >
              <Tooltip placement="right" title={esES.TABLE.BUTTONS.DELETE}>
                <Button size="small" ghost type="danger">
                  <DeleteOutlined />
                </Button>
              </Tooltip>
            </Popconfirm>
          </div>
        );
      }

      if (column.custom && typeof props.custom === 'function') {
        column.render = (text, record) => <div>{props.custom(record)}</div>;
      }

      if (column.date) {
        column.render = (value) => moment(value).format('ll');
      }

      if (column.datetime) {
        column.render = (value) => moment(value).format('llll');
      }

      return column;
    });
  };

  const getNestedValue = (record, index) => {
    const indexParsed = index.split('.');
    let value = record;
    for (let i = 0; i < indexParsed.length; i++) {
      const key = indexParsed[i];
      value = value?.[key];
    }
    return value || '';
  };

  const handleChange = (pagination, filters, sorter) => {
    setFilteredInfo(filters);
    setSortedInfo(sorter);
  };

  const handleSearch = (selectedKeys, confirm) => {
    confirm();
    setSearchText(selectedKeys[0]);
  };

  const handleReset = (clearFilters) => {
    clearFilters();
    setSearchText('');
  };

  const handleColumnSelection = (value) => {
    const result = parseColumns(props.columns).filter((column) => 
      value.includes(column.column) || column.action
    );
    setColumns(result);
  };

  const defaultColumns = () => {
    return props.columns
      .filter((element) => element.column !== undefined)
      .map((a) => a.column);
  };

  const onPageSizeChange = (current, newSize) => {
    setPageSize(newSize);
  };

  useEffect(() => {
    const parsedColumns = parseColumns(props.columns);
    setColumns(parsedColumns);
  }, [props.columns]);

  return (
    <div>
      <Select
        mode="multiple"
        style={{ width: '100%', display: props.isBoxVisible ? 'block' : 'none' }}
        placeholder={esES.TABLE.SELECT_FILTER_COLUMN}
        defaultValue={defaultColumns()}
        onChange={handleColumnSelection}
      >
        {props.columns
          .filter((element) => element.column !== undefined)
          .map((element) => (
            <Option key={element.column}>{element.title}</Option>
          ))}
      </Select>
      <Table
        size={props.size || 'default'}
        columns={columns}
        className={`r-table ${props.nested ? 'nested' : ''}`}
        rowSelection={props.rowSelection}
        dataSource={props.datasources}
        onChange={handleChange}
        scroll={props.scroll || { x: true, y: false }}
        rowKey={columnKeyRef.current}
        footer={props.footer}
        expandedRowRender={props.expandedRowRender}
        pagination={{
          pageSize,
          showSizeChanger: true,
          onShowSizeChange: onPageSizeChange,
          pageSizeOptions: ['5', '10', '20', '30', '100'],
          size: 'small',
        }}
      />
    </div>
  );
};

export default RTable;