import { useState, useEffect, useCallback, useRef } from 'react';
import RTable from './r-table';
import { Card, Drawer, Form, Button, Divider, Row, Col, Spin, Dropdown, Menu, Modal, message, Tooltip } from 'antd';
import { SettingOutlined, PlusOutlined, DeleteOutlined, DownOutlined, FileExcelOutlined } from '@ant-design/icons';
import equal from 'fast-deep-equal';
import * as FileSaver from 'file-saver';
import * as XLSX from 'xlsx';
import esES from '../../assets/i18n/es_ES.json';

const { confirm } = Modal;
const { useForm } = Form;

const TIME_DISPLAY_SUCCESS_MESSAGES = 1;
const TIME_DISPLAY_FAIL_MESSAGES = 5;

/**
 * Function Component RTableComposed
 */
const RTableComposed = (props) => {
  const [isDrawerVisible, setIsDrawerVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isDeleteEnable, setIsDeleteEnable] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [defaultData, setDefaultData] = useState(undefined);
  const [showTableSetting, setShowTableSetting] = useState(false);

  // Crear refs para almacenar los valores anteriores de las props
  const prevResponseRef = useRef();
  const prevLoadingRef = useRef();
  const prevEditDataRef = useRef();

  const [form] = useForm();

  const showDrawer = () => {
    setIsDrawerVisible(true);
    setDefaultData(undefined);
  };

  const onClose = () => {
    setIsDrawerVisible(false);
  };

  useEffect(() => {
    // Comparar props.response con el valor anterior
    if (!equal(props.response, prevResponseRef.current)) {
      displayResponseMessage(props.response);
    }

    // Comparar props.loading con el valor anterior
    if (!equal(props.loading, prevLoadingRef.current)) {
      setLoading(props.loading);
    }

    // Comparar props.editData con el valor anterior
    if (props.editData && !equal(props.editData, prevEditDataRef.current)) {
      showEdit(props.editData);
    }

    // Actualizar los refs con los valores actuales después de cada render
    prevResponseRef.current = props.response;
    prevLoadingRef.current = props.loading;
    prevEditDataRef.current = props.editData;
  });

  const displayResponseMessage = useCallback((response) => {
    if (!response) return;
    switch(response.status) {
      case 200:
        message.success(response.message, TIME_DISPLAY_SUCCESS_MESSAGES);
        break;
      case 201:
        message.success(response.message, TIME_DISPLAY_SUCCESS_MESSAGES);
        break;
      case 204:
        message.warning(response.message, TIME_DISPLAY_SUCCESS_MESSAGES);
        break;
      case 401:
        message.warning(response.message, TIME_DISPLAY_FAIL_MESSAGES);
        break;
      default:
        message.error(response.message, TIME_DISPLAY_FAIL_MESSAGES);
        break;
    }
  }, []);

  const exportToExcel = useCallback((csvData, fileName) => {
    if (csvData && fileName) {
      const fileType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
      const fileExtension = '.xlsx';
      let date = new Date();
      let name = fileName + '-' + date.getFullYear() + (date.getMonth()+1) + 
      date.getDate() + date.getHours() + date.getMinutes() + date.getSeconds();

      const ws = XLSX.utils.json_to_sheet(csvData);
      const wb = { Sheets: { 'data': ws }, SheetNames: ['data'] };
      const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array'});
      const data = new Blob([excelBuffer], {type: fileType});
      FileSaver.saveAs(data, name + fileExtension);
    }
  }, []);

  const rowSelection = {
    onChange: (selectedRowKeys, selectedRows) => {
      console.log(`selectedRowKeys: ${selectedRowKeys}`, 'selectedRows: ', selectedRows);
      if (selectedRows && Array.isArray(selectedRows) && selectedRows.length > 0) {
        setIsDeleteEnable(true);
      } else {
        setIsDeleteEnable(false);
      }
      setSelectedRows(selectedRows);
    },
    onSelect: (record, selected, selectedRows) => {
      setSelectedRows(selectedRows);
      console.log(record, selected, selectedRows);
    },
    onSelectAll: (selected, selectedRows, changeRows) => {
      console.log(selected, selectedRows, changeRows);
    },
  };

  const getColumnKey = useCallback((columns) => {
    if (columns && Array.isArray(columns) && columns.length > 0) {
      const result = columns.find(column => column.isKey);
      if (result) {
        return result.column;
      }
    }
  }, []);

  const onDeleteSelected = useCallback(() => {
    if (selectedRows && selectedRows.length > 0) {
      const keyColumn = getColumnKey(props.columns);
      selectedRows.forEach(element => {
        props.onDelete(element[keyColumn]);
        setLoading(true);
      });
    }
  }, [selectedRows, props.onDelete, getColumnKey, props.columns]);

  const showEdit = useCallback((data) => {
    setIsDrawerVisible(true);
    setDefaultData(data);
  }, []);

  const showDeleteConfirm = useCallback((deleteOperation) => {
    confirm({
      title: `${esES.TABLE.MODAL.DELETE_CONFIRMATION_TITLE} ${props.title}?`,
      content: `${esES.TABLE.MODAL.DELETE_CONFIRMATION_CONTENT}`,
      okText: `${esES.TABLE.MODAL.DELETE_CONFIRMATION_YES}`,
      okType: 'danger',
      cancelText: `${esES.TABLE.MODAL.DELETE_CONFIRMATION_NO}`,
      onOk() {
        deleteOperation();
      },
      onCancel() {
        console.log('Cancel Delete');
      },
    });
  }, [props.title]);

  const hideTableSetting = useCallback(() => {
    setShowTableSetting(prev => !prev);
  }, []);

  const exportMenu = (
    <Menu>
      <Menu.Item key="1" onClick={() => exportToExcel(props.datasources, props.title)}>
        <FileExcelOutlined />
        Excel
      </Menu.Item>
      {/* <Menu.Item key="2">
        <Icon type="file-pdf" />
        PDF
      </Menu.Item> */}
    </Menu>
  );

  return (
    <Card title={props.title} extra={ 
        <Tooltip placement="left" title={esES.TABLE.BUTTONS.SETTINGS}>
          <Button type="dashed" onClick={hideTableSetting}>
            <SettingOutlined />
          </Button>
        </Tooltip>
        }>
      { props.form && typeof props.form === "function" &&
        <Drawer title={props.title} width={400} destroyOnClose={true} onClose={onClose} visible={isDrawerVisible}>
          <div>{props.form(defaultData)}</div>
        </Drawer>
      }
      <Row gutter={16}>
        <Col span={8}>
          { props.form && typeof props.form === "function" && (
            <Button type="primary" onClick={showDrawer}>
              <PlusOutlined /> {esES.TABLE.BUTTONS.NEW}
            </Button>
          )}
        </Col>
        <Col offset={8} span={8} align="right" className="table-action-buttons">
          <Button type="danger" disabled={!isDeleteEnable} onClick={() => showDeleteConfirm(onDeleteSelected)} ghost>
            <DeleteOutlined /> {esES.TABLE.BUTTONS.DELETE}
          </Button>
          <Dropdown overlay={exportMenu}>
            <Button>
              {esES.TABLE.BUTTONS.EXPORT} <DownOutlined />
            </Button>
          </Dropdown>
        </Col>
      </Row>
      <Divider/>
      <Spin tip={esES.TABLE.SPINNER} spinning={loading}>
        <RTable 
          size={props.size}
          columns={props.columns}
          datasources={props.datasources}
          color={props.color}
          rowSelection={rowSelection}
          onDelete={props.onDelete}
          onEdit={showEdit}
          custom={props.custom}
          isBoxVisible={showTableSetting}/>
      </Spin>
    </Card>
  );
};

export default RTableComposed;